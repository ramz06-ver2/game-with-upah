// Singleton 3D WebGL character preview renderer for the Main Menu left column.
// Uses ONE persistent WebGLRenderer (prevents context leaks) and pauses its rAF loop while in gameplay!
import * as THREE from 'three';
import { buildCharacterModel, applyExpression } from './characters.js';

export function createChefPreviewRenderer() {
  let renderer = null;
  let scene = null;
  let camera = null;
  let turntable = null;
  let currentModel = null;
  let currentStyleId = null;
  let currentContainer = null;
  let rafId = 0;
  let lastT = 0;
  let elapsed = 0;
  let userYaw = 0.25;
  let dragging = false;
  let dragStartX = 0;
  let dragStartYaw = 0;

  function ensureInit() {
    if (renderer) return;
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.cursor = 'grab';

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30);
    camera.position.set(0, 1.48, 3.85);
    camera.lookAt(0, 0.86, 0);

    // Warm studio lighting matching in-game look
    const hemi = new THREE.HemisphereLight('#fff5e4', '#5c3c28', 0.95);
    const key = new THREE.DirectionalLight('#ffedd5', 1.65);
    key.position.set(3.2, 5.2, 4.2);
    const rim = new THREE.DirectionalLight('#7dd3fc', 0.65);
    rim.position.set(-3.5, 3.0, -3.2);
    scene.add(hemi, key, rim);

    turntable = new THREE.Group();
    scene.add(turntable);

    // Warm wooden circular podium stage
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(0.84, 0.94, 0.16, 32),
      new THREE.MeshStandardMaterial({ color: '#7c4a26', roughness: 0.62, metalness: 0.08 })
    );
    base.position.y = -0.08;
    const rimRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.84, 0.032, 10, 32),
      new THREE.MeshStandardMaterial({ color: '#eab308', roughness: 0.25, metalness: 0.82 })
    );
    rimRing.rotation.x = Math.PI / 2;
    rimRing.position.y = 0.0;
    turntable.add(base, rimRing);

    // Drag-to-rotate 360 degrees
    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', (e) => {
      dragging = true;
      dragStartX = e.clientX;
      dragStartYaw = userYaw;
      dom.style.cursor = 'grabbing';
      try {
        dom.setPointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    });
    dom.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      userYaw = dragStartYaw + (e.clientX - dragStartX) * 0.014;
    });
    const endDrag = () => {
      dragging = false;
      dom.style.cursor = 'grab';
    };
    dom.addEventListener('pointerup', endDrag);
    dom.addEventListener('pointercancel', endDrag);
  }

  function resize() {
    if (!renderer || !currentContainer) return;
    const w = Math.max(120, currentContainer.clientWidth || 240);
    const h = Math.max(120, currentContainer.clientHeight || 250);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  function setChef(styleId) {
    ensureInit();
    if (styleId === currentStyleId && currentModel) return;
    currentStyleId = styleId;
    if (currentModel) {
      turntable.remove(currentModel);
      currentModel = null;
    }
    const model = buildCharacterModel(styleId);
    const s = 1.04 * (model.userData.baseScale || 1.0);
    model.scale.setScalar(s);
    applyExpression(model, 'happy');
    turntable.add(model);
    currentModel = model;
  }

  function tick(now) {
    if (!currentContainer || !renderer) return;
    rafId = requestAnimationFrame(tick);
    const dt = lastT > 0 ? Math.min(0.05, (now - lastT) * 0.001) : 0.016;
    lastT = now;
    elapsed += dt;

    if (!dragging) userYaw += dt * 0.45;
    turntable.rotation.y = userYaw;

    if (currentModel) {
      const rig = currentModel.userData.animRig;
      const face = currentModel.userData.faceRig;
      if (rig) {
        const p = elapsed * 2.8;
        rig.body.scale.y = 1 + Math.sin(p) * 0.018;
        rig.head.position.y = rig.baseHeadY + Math.sin(p) * 0.012;
        rig.leftArm.rotation.x = Math.sin(p * 0.75) * 0.1;
        rig.rightArm.rotation.x = -Math.sin(p * 0.75) * 0.1;
        if (face) {
          rig.blinkTimer -= dt;
          if (rig.blinkTimer <= 0) {
            rig.isBlinking = !rig.isBlinking;
            rig.blinkTimer = rig.isBlinking ? 0.11 : 2.3 + Math.random() * 2.4;
          }
          const ty = rig.isBlinking ? 0.1 : 1.0;
          face.leftEyeWrap.scale.y += (ty - face.leftEyeWrap.scale.y) * 0.35;
          face.rightEyeWrap.scale.y += (ty - face.rightEyeWrap.scale.y) * 0.35;
        }
      }
    }

    renderer.render(scene, camera);
  }

  function mount(containerEl, styleId) {
    if (!containerEl) return;
    ensureInit();
    if (currentContainer !== containerEl) {
      currentContainer = containerEl;
      if (renderer.domElement.parentNode !== containerEl) {
        containerEl.innerHTML = '';
        containerEl.appendChild(renderer.domElement);
      }
    }
    setChef(styleId);
    resize();
    if (!rafId) {
      lastT = 0;
      rafId = requestAnimationFrame(tick);
    }
  }

  function unmount() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    currentContainer = null;
  }

  window.addEventListener('resize', () => {
    if (currentContainer) resize();
  });

  return { mount, setChef, unmount };
}
