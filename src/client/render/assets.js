// Lazy GLB loader & cache for Blender 5.3.1 + KayKit CC0 HD Stage Environments
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const BASE_MODELS = '/assets/models';
const gltfLoader = new GLTFLoader();

const envGlbCache = new Map();
const envGlbPromises = new Map();

const ENV_GLB_FILES = {
  bistro_sunlit: 'env_garden_cafe.glb',
  burger_express: 'env_mall_atrium.glb',
  inferno_split: 'env_luxury_ballroom.glb',
};

/**
 * Load & cache a Blender-built stage environment GLB lazily per levelId
 * (only downloads the active stage's ~334-874 KB world).
 */
export function getStageEnvironmentGLB(levelId, onReady = null) {
  const key = ENV_GLB_FILES[levelId] ? levelId : 'bistro_sunlit';
  if (envGlbCache.has(key)) {
    return envGlbCache.get(key).clone(true);
  }
  if (!envGlbPromises.has(key)) {
    const file = ENV_GLB_FILES[key];
    const p = new Promise((resolve) => {
      gltfLoader.load(
        `${BASE_MODELS}/${file}`,
        (gltf) => {
          const root = gltf.scene;
          root.traverse((c) => {
            if (c.isMesh) {
              // Outer environment receives shadows cleanly without doubling shadow-map draw cost
              c.castShadow = false;
              c.receiveShadow = true;
              if (c.material) {
                const mats = Array.isArray(c.material) ? c.material : [c.material];
                for (const m of mats) {
                  if (m.map) m.map.anisotropy = 8;
                  if ('envMapIntensity' in m) m.envMapIntensity = 0.62;
                  if (m.emissiveIntensity && m.emissiveIntensity > 1) {
                    // Tune Blender EEVEE emission strength cleanly for our HDR AgX bloom pass
                    m.emissiveIntensity = Math.min(2.2, m.emissiveIntensity * 0.42);
                  }
                }
              }
            }
          });
          envGlbCache.set(key, root);
          resolve(root);
        },
        undefined,
        (err) => {
          console.warn(`[assets] failed to load env GLB ${file}:`, err?.message || err);
          resolve(null);
        }
      );
    });
    envGlbPromises.set(key, p);
  }
  if (onReady) {
    envGlbPromises.get(key).then((root) => {
      if (root) onReady(root.clone(true));
    });
  }
  return null;
}
