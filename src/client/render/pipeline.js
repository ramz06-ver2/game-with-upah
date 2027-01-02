// Custom HDR Multi-Pass WebGL2 Pipeline adapted from Master game files
// Scene (HalfFloat + Depth) -> Subtle Half-Res Contact AO -> Dual-Pyramid Selective Bloom -> AgX Tone Map + Warm-Cool Color Grading + Vignette -> FXAA
import * as THREE from 'three';

const FSV = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;

function fsMat(fragmentShader, uniforms = {}, extra = {}) {
  return new THREE.ShaderMaterial({
    vertexShader: FSV,
    fragmentShader,
    uniforms,
    depthTest: false,
    depthWrite: false,
    ...extra,
  });
}

export class KitchenPipeline {
  constructor(renderer, width, height) {
    this.r = renderer;
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
    this.quad.frustumCulled = false;
    this.qs = new THREE.Scene();
    this.qs.add(this.quad);
    this.qc = new THREE.Camera();

    // Subtle screen-space contact AO on half-resolution depth
    this.aoMat = fsMat(
      /* glsl */ `
      precision highp float;
      varying vec2 vUv;
      uniform sampler2D uDepth;
      uniform vec2 uPx;
      uniform float uNear;
      uniform float uFar;
      float lin(float z) {
        return (2.0 * uNear * uFar) / (uFar + uNear - (z * 2.0 - 1.0) * (uFar - uNear));
      }
      void main() {
        float d0 = lin(texture2D(uDepth, vUv).r);
        if (d0 >= uFar * 0.9) { gl_FragColor = vec4(1.0); return; }
        float occ = 0.0;
        vec2 dirs[8];
        dirs[0] = vec2(1.0, 0.0); dirs[1] = vec2(-1.0, 0.0);
        dirs[2] = vec2(0.0, 1.0); dirs[3] = vec2(0.0, -1.0);
        dirs[4] = vec2(0.7, 0.7); dirs[5] = vec2(-0.7, 0.7);
        dirs[6] = vec2(0.7, -0.7); dirs[7] = vec2(-0.7, -0.7);
        float radius = clamp(32.0 / max(d0, 4.0), 1.8, 7.5);
        for (int i = 0; i < 8; i++) {
          float ds = lin(texture2D(uDepth, vUv + dirs[i] * uPx * radius).r);
          float diff = d0 - ds;
          if (diff > 0.05 && diff < 1.65) {
            occ += smoothstep(0.05, 0.32, diff) * (1.0 - smoothstep(0.65, 1.65, diff));
          }
        }
        float ao = clamp(1.0 - occ * 0.21, 0.30, 1.0);
        gl_FragColor = vec4(ao, ao, ao, 1.0);
      }`,
      {
        uDepth: { value: null },
        uPx: { value: new THREE.Vector2() },
        uNear: { value: 0.5 },
        uFar: { value: 90.0 },
      }
    );

    // Bloom downsample (with bright-pass threshold on first pass)
    this.downMat = fsMat(
      /* glsl */ `
      precision highp float;
      varying vec2 vUv;
      uniform sampler2D uC;
      uniform vec2 uPx;
      uniform float uFirst;
      vec3 tap(vec2 o) {
        vec3 c = min(texture2D(uC, vUv + o * uPx).rgb, vec3(16.0));
        if (uFirst > 0.5) {
          float lum = max(c.r, max(c.g, c.b));
          c *= smoothstep(2.15, 3.45, lum);
        }
        return c;
      }
      void main() {
        vec3 col = tap(vec2(0.0)) * 0.25
          + (tap(vec2(1.0, 1.0)) + tap(vec2(-1.0, 1.0)) + tap(vec2(1.0, -1.0)) + tap(vec2(-1.0, -1.0))) * 0.125
          + (tap(vec2(2.0, 0.0)) + tap(vec2(-2.0, 0.0)) + tap(vec2(0.0, 2.0)) + tap(vec2(0.0, -2.0))) * 0.0625;
        gl_FragColor = vec4(col, 1.0);
      }`,
      { uC: { value: null }, uPx: { value: new THREE.Vector2() }, uFirst: { value: 0 } }
    );

    // Bloom upsample (additive tent filter)
    this.upMat = fsMat(
      /* glsl */ `
      precision highp float;
      varying vec2 vUv;
      uniform sampler2D uC;
      uniform vec2 uPx;
      void main() {
        vec3 s = texture2D(uC, vUv).rgb * 4.0;
        s += (texture2D(uC, vUv + vec2(1.0, 0.0) * uPx).rgb + texture2D(uC, vUv + vec2(-1.0, 0.0) * uPx).rgb +
              texture2D(uC, vUv + vec2(0.0, 1.0) * uPx).rgb + texture2D(uC, vUv + vec2(0.0, -1.0) * uPx).rgb) * 2.0;
        s += texture2D(uC, vUv + vec2(1.0, 1.0) * uPx).rgb + texture2D(uC, vUv + vec2(-1.0, 1.0) * uPx).rgb +
             texture2D(uC, vUv + vec2(1.0, -1.0) * uPx).rgb + texture2D(uC, vUv + vec2(-1.0, -1.0) * uPx).rgb;
        gl_FragColor = vec4(s / 16.0 * 0.88, 1.0);
      }`,
      { uC: { value: null }, uPx: { value: new THREE.Vector2() } },
      { transparent: true, blending: THREE.AdditiveBlending }
    );

    // AgX-inspired stylized filmic tone mapping + warm/cool split-tone color grading + subtle vignette
    this.finalMat = fsMat(
      /* glsl */ `
      precision highp float;
      varying vec2 vUv;
      uniform sampler2D uC;
      uniform sampler2D uB;
      uniform sampler2D uAO;
      uniform float uBloom;
      uniform float uExposure;
      uniform float uTime;
      uniform float uPanic;

      vec3 agxDefaultContrastApprox(vec3 x) {
        vec3 x2 = x * x;
        vec3 x4 = x2 * x2;
        return + 15.5 * x4 * x2
               - 40.14 * x4 * x
               + 31.96 * x4
               - 6.868 * x2 * x
               + 0.4298 * x2
               + 0.1191 * x
               - 0.00232;
      }

      vec3 agxTone(vec3 col) {
        const mat3 inset = mat3(
          0.84247906, 0.04232824, 0.04237565,
          0.0784336,  0.87846864, 0.0784336,
          0.07922375, 0.07916613, 0.87914297
        );
        const mat3 outset = mat3(
           1.1968790, -0.05289685, -0.05297164,
          -0.09802088, 1.15190313, -0.09804345,
          -0.09902974,-0.09896118,  1.15107368
        );
        col = inset * max(col, vec3(0.0));
        col = clamp(log2(max(col, vec3(1e-6))), -12.47393, 4.026069);
        col = (col - (-12.47393)) / (4.026069 - (-12.47393));
        col = agxDefaultContrastApprox(col);
        col = outset * col;
        return clamp(col, 0.0, 1.0);
      }

      void main() {
        vec2 d = vUv - 0.5;
        vec3 col = texture2D(uC, vUv).rgb;
        float ao = texture2D(uAO, vUv).r;
        col *= mix(1.0, ao, 0.9);
        col += texture2D(uB, vUv).rgb * uBloom;

        col = agxTone(col * uExposure);
        // Linear -> sRGB with gentle shadow depth curve so darks stay rich & never look milky/washed out
        col = mix(col * 12.92, 1.055 * pow(max(col, vec3(1e-5)), vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), col));
        col = pow(max(col, vec3(0.0)), vec3(1.10));

        // Rich Pixar/Overcooked vibrance + crisp warm-cool split-tone color grading
        float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
        float satBoost = 1.26 - 0.08 * lum;
        col = mix(vec3(lum), col, satBoost);
        vec3 shadowTint = vec3(-0.022, -0.012, 0.028);
        vec3 highlightTint = vec3(0.032, 0.012, -0.022);
        col += mix(shadowTint, highlightTint, smoothstep(0.18, 0.78, lum));

        // Balanced filmic S-curve contrast (preserves detail in both highlights & shadows)
        col = mix(col, col * col * (3.0 - 2.0 * col), 0.42);

        // Cozy vignette (pulses softly red during final 30s panic!)
        float vig = dot(d * vec2(1.04, 1.1), d * vec2(1.04, 1.1));
        float vigAmt = vig * 0.48;
        vec3 vigCol = mix(vec3(0.04, 0.015, 0.01), vec3(0.68, 0.06, 0.05), uPanic * (0.45 + 0.35 * sin(uTime * 6.5)));
        col = mix(col, vigCol, clamp(vigAmt + uPanic * vig * 0.45, 0.0, 0.65));

        gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
      }`,
      {
        uC: { value: null },
        uB: { value: null },
        uAO: { value: null },
        uBloom: { value: 0.11 },
        uExposure: { value: 0.46 },
        uTime: { value: 0 },
        uPanic: { value: 0 },
      }
    );

    // Crisp FXAA pass
    this.fxaaMat = fsMat(
      /* glsl */ `
      precision highp float;
      varying vec2 vUv;
      uniform sampler2D uC;
      uniform vec2 uPx;
      float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
      void main() {
        vec3 m = texture2D(uC, vUv).rgb;
        float M = luma(m);
        float a = luma(texture2D(uC, vUv + vec2(-1.0, -1.0) * uPx).rgb);
        float b = luma(texture2D(uC, vUv + vec2(1.0, -1.0) * uPx).rgb);
        float c = luma(texture2D(uC, vUv + vec2(-1.0, 1.0) * uPx).rgb);
        float d = luma(texture2D(uC, vUv + vec2(1.0, 1.0) * uPx).rgb);
        float mn = min(M, min(min(a, b), min(c, d)));
        float mx = max(M, max(max(a, b), max(c, d)));
        if (mx - mn < max(0.04, mx * 0.09)) { gl_FragColor = vec4(m, 1.0); return; }
        vec2 g = vec2(-((a + b) - (c + d)), (a + c) - (b + d));
        float r = max((a + b + c + d) * 0.03125, 0.0078);
        g = clamp(g / (min(abs(g.x), abs(g.y)) + r), -8.0, 8.0) * uPx;
        vec3 A = 0.5 * (texture2D(uC, vUv - g / 6.0).rgb + texture2D(uC, vUv + g / 6.0).rgb);
        vec3 B = A * 0.5 + 0.25 * (texture2D(uC, vUv - g * 0.5).rgb + texture2D(uC, vUv + g * 0.5).rgb);
        float q = luma(B);
        gl_FragColor = vec4((q < mn || q > mx) ? A : B, 1.0);
      }`,
      { uC: { value: null }, uPx: { value: new THREE.Vector2() } }
    );

    this.allTargets = [];
    this.usePost = true;
    this.resize(width, height);
  }

  blit(mat, target) {
    this.quad.material = mat;
    this.r.setRenderTarget(target);
    this.r.render(this.qs, this.qc);
  }

  resize(width, height) {
    for (const t of this.allTargets) t.dispose();
    this.w = Math.max(2, Math.floor(width));
    this.h = Math.max(2, Math.floor(height));

    const hf = {
      type: THREE.HalfFloatType,
      depthBuffer: false,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
    };

    const depthTex = new THREE.DepthTexture(this.w, this.h, THREE.UnsignedIntType);
    this.A = new THREE.WebGLRenderTarget(this.w, this.h, {
      type: THREE.HalfFloatType,
      depthTexture: depthTex,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
    });
    this.C = new THREE.WebGLRenderTarget(Math.max(2, this.w >> 1), Math.max(2, this.h >> 1), {
      depthBuffer: false,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
    });
    this.D = new THREE.WebGLRenderTarget(this.w, this.h, {
      depthBuffer: false,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
    });
    this.M = [1, 2, 3, 4, 5].map(
      (i) => new THREE.WebGLRenderTarget(Math.max(2, this.w >> i), Math.max(2, this.h >> i), hf)
    );
    this.allTargets = [this.A, this.C, this.D, ...this.M];
  }

  render(scene, camera, time, panic = 0) {
    if (!this.usePost) {
      this.r.setRenderTarget(null);
      this.r.render(scene, camera);
      return;
    }

    const { r, A, C, D, M } = this;
    r.autoClear = true;
    r.setRenderTarget(A);
    r.clear();
    r.render(scene, camera);

    // AO pass
    this.aoMat.uniforms.uDepth.value = A.depthTexture;
    this.aoMat.uniforms.uPx.value.set(1 / C.width, 1 / C.height);
    this.aoMat.uniforms.uNear.value = camera.near;
    this.aoMat.uniforms.uFar.value = camera.far;
    this.blit(this.aoMat, C);

    // Bloom pyramid downsample
    let prev = A;
    for (let i = 0; i < M.length; i++) {
      this.downMat.uniforms.uC.value = prev.texture;
      this.downMat.uniforms.uPx.value.set(1 / prev.width, 1 / prev.height);
      this.downMat.uniforms.uFirst.value = i === 0 ? 1 : 0;
      this.blit(this.downMat, M[i]);
      prev = M[i];
    }

    // Bloom pyramid upsample
    for (let i = M.length - 1; i > 0; i--) {
      this.upMat.uniforms.uC.value = M[i].texture;
      this.upMat.uniforms.uPx.value.set(1 / M[i].width, 1 / M[i].height);
      this.blit(this.upMat, M[i - 1]);
    }

    // Final color grading & AgX tone mapping
    const f = this.finalMat.uniforms;
    f.uC.value = A.texture;
    f.uB.value = M[0].texture;
    f.uAO.value = C.texture;
    f.uTime.value = time;
    f.uPanic.value = panic;
    this.blit(this.finalMat, D);

    // FXAA to screen
    this.fxaaMat.uniforms.uC.value = D.texture;
    this.fxaaMat.uniforms.uPx.value.set(1 / this.w, 1 / this.h);
    this.blit(this.fxaaMat, null);
  }
}
