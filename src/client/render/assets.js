// Async loader & normalizer for Blender-authored KitchenChaos PBR assets (FBX + WebP ORM)
// plus Blender 5.3.1 + KayKit CC0 themed stage environment GLBs.
import * as THREE from 'three';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const BASE_MODELS = '/assets/models';
const BASE_TEX = '/assets/textures';

const fbxLoader = new FBXLoader();
const gltfLoader = new GLTFLoader();
const texLoader = new THREE.TextureLoader();

const modelCache = new Map();
const envGlbCache = new Map();
const envGlbPromises = new Map();
const matCache = new Map();
const readyCallbacks = new Set();

const ENV_GLB_FILES = {
  bistro_sunlit: 'env_garden_cafe.glb',
  burger_express: 'env_mall_atrium.glb',
  inferno_split: 'env_luxury_ballroom.glb',
};

let loadPromise = null;
let assetsLoaded = false;

function loadTex(url, isSRGB = false) {
  return new Promise((resolve, reject) => {
    texLoader.load(
      url,
      (tex) => {
        tex.colorSpace = isSRGB ? THREE.SRGBColorSpace : THREE.NoColorSpace;
        tex.anisotropy = 8;
        tex.needsUpdate = true;
        resolve(tex);
      },
      undefined,
      reject
    );
  });
}

function loadFBX(url) {
  return new Promise((resolve, reject) => {
    fbxLoader.load(url, resolve, undefined, reject);
  });
}

async function buildPBRMaterial(key, albedoFile, normalFile, ormFile, opts = {}) {
  if (matCache.has(key)) return matCache.get(key);
  const [map, normalMap, ormMap] = await Promise.all([
    loadTex(`${BASE_TEX}/${albedoFile}`, true),
    loadTex(`${BASE_TEX}/${normalFile}`, false),
    loadTex(`${BASE_TEX}/${ormFile}`, false),
  ]);
  // Unity MetallicSmoothness was packed into WebP ORM: R=1.0, G=Roughness(1-smoothness), B=Metallic
  const mat = new THREE.MeshStandardMaterial({
    map,
    normalMap,
    normalScale: new THREE.Vector2(opts.normalScale ?? 1.0, opts.normalScale ?? 1.0),
    roughnessMap: ormMap,
    metalnessMap: ormMap,
    roughness: opts.roughness ?? 1.0,
    metalness: opts.metalness ?? 1.0,
    side: opts.side ?? THREE.FrontSide,
    color: opts.color ?? '#ffffff',
  });
  matCache.set(key, mat);
  return mat;
}

/**
 * Normalize an imported FBX group so it sits cleanly centered on XZ with bottom at y=0
 * and scaled uniformly to target dimensions.
 */
function normalizeModel(root, material, { targetWidth = null, targetHeight = null, targetMax = null, rotX = 0, rotY = 0 } = {}) {
  const holder = new THREE.Group();

  // Apply material & shadows to every mesh inside the FBX
  root.traverse((child) => {
    if (child.isMesh) {
      child.material = material;
      child.castShadow = true;
      child.receiveShadow = true;
      // Preserve crisp shading on stylized assets
      if (child.geometry && !child.geometry.attributes.normal) {
        child.geometry.computeVertexNormals();
      }
    }
  });

  if (rotX) root.rotation.x = rotX;
  if (rotY) root.rotation.y = rotY;
  holder.add(root);
  holder.updateMatrixWorld(true);

  const box = new THREE.Box3().setFromObject(holder);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);

  let scale = 1;
  if (targetWidth != null && size.x > 0.0001) {
    scale = targetWidth / size.x;
  } else if (targetHeight != null && size.y > 0.0001) {
    scale = targetHeight / size.y;
  } else if (targetMax != null) {
    const m = Math.max(size.x, size.y, size.z);
    if (m > 0.0001) scale = targetMax / m;
  }

  root.scale.multiplyScalar(scale);
  holder.updateMatrixWorld(true);

  const scaledBox = new THREE.Box3().setFromObject(holder);
  const scaledCenter = new THREE.Vector3();
  scaledBox.getCenter(scaledCenter);

  root.position.x -= scaledCenter.x;
  root.position.z -= scaledCenter.z;
  root.position.y -= scaledBox.min.y;
  holder.updateMatrixWorld(true);

  // Measure final dimensions for callers that need exact top surface height
  const finalBox = new THREE.Box3().setFromObject(holder);
  const finalSize = new THREE.Vector3();
  finalBox.getSize(finalSize);
  holder.userData.size = finalSize;

  return holder;
}

export function isKitchenAssetsReady() {
  return assetsLoaded;
}

export function onKitchenAssetsReady(cb) {
  if (assetsLoaded) {
    cb();
    return () => {};
  }
  readyCallbacks.add(cb);
  return () => readyCallbacks.delete(cb);
}

/**
 * Returns a fast cloned instance of a loaded normalized FBX asset, or null if unavailable.
 */
export function cloneKitchenAsset(name) {
  const proto = modelCache.get(name);
  if (!proto) return null;
  const clone = proto.clone(true);
  clone.userData.size = proto.userData.size?.clone?.() || null;
  return clone;
}

export function getKitchenAssetSize(name) {
  return modelCache.get(name)?.userData?.size || null;
}

export function getKitchenPBRMaterial(key) {
  return matCache.get(key) || null;
}

/**
 * Load & cache a Blender-built stage environment GLB (lazy per levelId so browser only downloads
 * the active stage's ~330-870 KB world!). Calls onReady() when ready if not yet cached.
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
              // Outer environment receives ground shadows cleanly without doubling shadow-map draw cost
              c.castShadow = false;
              c.receiveShadow = true;
              if (c.material) {
                const mats = Array.isArray(c.material) ? c.material : [c.material];
                for (const m of mats) {
                  if (m.map) m.map.anisotropy = 8;
                  if (m.emissiveIntensity && m.emissiveIntensity > 1) {
                    // Tune Blender EEVEE emission strength cleanly for our HDR AgX bloom pass
                    m.emissiveIntensity = Math.min(2.4, m.emissiveIntensity * 0.45);
                  }
                }
              }
            }
          });
          envGlbCache.set(key, root);
          console.info(`[assets] loaded Blender HD environment: ${file}`);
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

/**
 * Preload all KitchenChaos FBX models and optimized WebP PBR texture packs once.
 * Never throws; any missing file falls back gracefully to procedural meshes.
 */
export function loadKitchenAssets() {
  if (loadPromise) return loadPromise;

  loadPromise = (async () => {
    try {
      // Load PBR material sets in parallel
      const [
        counterMat,
        counterBlueMat,
        stoveMat,
        boardMat,
        knifeMat,
        trashMat,
        panMat,
        plateMat,
        tomatoMat,
        lettuceMat,
        cheeseMat,
        breadMat,
        meatMat,
      ] = await Promise.all([
        buildPBRMaterial('counter', 'counter_albedo.webp', 'counter_normal.webp', 'counter_orm.webp', { normalScale: 0.9 }),
        buildPBRMaterial('counter_blue', 'counter_blue_albedo.webp', 'counter_normal.webp', 'counter_orm.webp', { normalScale: 0.9 }),
        buildPBRMaterial('stove', 'stove_albedo.webp', 'stove_normal.webp', 'stove_orm.webp', { normalScale: 0.85 }),
        buildPBRMaterial('board', 'chopping_board_albedo.webp', 'chopping_board_normal.webp', 'chopping_board_orm.webp', { normalScale: 0.9 }),
        buildPBRMaterial('knife', 'knife_albedo.webp', 'knife_normal.webp', 'knife_orm.webp', { normalScale: 0.8 }),
        buildPBRMaterial('trash', 'trash_albedo.webp', 'trash_normal.webp', 'trash_orm.webp', { normalScale: 0.85 }),
        buildPBRMaterial('pan', 'pan_albedo.webp', 'pan_normal.webp', 'pan_orm.webp', { normalScale: 0.85 }),
        buildPBRMaterial('plate', 'plate_albedo.webp', 'plate_normal.webp', 'plate_orm.webp', { normalScale: 0.7 }),
        buildPBRMaterial('tomato', 'tomato_albedo.webp', 'tomato_normal.webp', 'tomato_orm.webp', { normalScale: 0.9 }),
        buildPBRMaterial('lettuce', 'lettuce_albedo.webp', 'lettuce_normal.webp', 'lettuce_orm.webp', { normalScale: 0.9, side: THREE.DoubleSide }),
        buildPBRMaterial('cheese', 'cheese_albedo.webp', 'cheese_normal.webp', 'cheese_orm.webp', { normalScale: 0.75 }),
        buildPBRMaterial('bread', 'bread_albedo.webp', 'bread_normal.webp', 'bread_orm.webp', { normalScale: 0.9 }),
        buildPBRMaterial('meat', 'meat_albedo.webp', 'meat_normal.webp', 'meat_orm.webp', { normalScale: 1.0 }),
      ]);

      // Load FBX meshes in parallel (total ~689 KB uncompressed)
      const specs = [
        ['counter', 'ClearCounter.fbx', counterMat, { targetWidth: 1.58 }],
        ['counter_blue', 'ClearCounter.fbx', counterBlueMat, { targetWidth: 1.58 }],
        ['stove', 'StoveCounter.fbx', stoveMat, { targetMax: 1.24 }],
        ['board', 'ChoppingBoard.fbx', boardMat, { targetMax: 1.18 }],
        ['knife', 'Knife.fbx', knifeMat, { targetMax: 0.82 }],
        ['trash', 'Trash.fbx', trashMat, { targetHeight: 1.02 }],
        ['pan', 'FryingPan.fbx', panMat, { targetMax: 1.15 }],
        ['plate', 'Plate.fbx', plateMat, { targetMax: 0.92 }],
        ['tomato_raw', 'Tomato.fbx', tomatoMat, { targetMax: 0.56 }],
        ['tomato_sliced', 'TomatoSliced.fbx', tomatoMat, { targetMax: 0.58 }],
        ['lettuce_raw', 'Cabbage.fbx', lettuceMat, { targetMax: 0.62 }],
        ['lettuce_sliced', 'CabbageSlice_Shaped.fbx', lettuceMat, { targetMax: 0.56 }],
        ['lettuce_flat', 'CabbageSlice_Flat.fbx', lettuceMat, { targetMax: 0.58 }],
        ['cheese_raw', 'Cheese.fbx', cheeseMat, { targetMax: 0.56 }],
        ['cheese_sliced', 'CheeseSliced.fbx', cheeseMat, { targetMax: 0.56 }],
        ['bread_bottom', 'BreadBottom.fbx', breadMat, { targetMax: 0.58 }],
        ['bread_top', 'BreadTop.fbx', breadMat, { targetMax: 0.58 }],
        ['meat_raw', 'MeatUncooked.fbx', meatMat, { targetMax: 0.54 }],
        ['meat_cooked', 'MeatCooked.fbx', meatMat, { targetMax: 0.54 }],
        ['meat_burned', 'MeatBurned.fbx', meatMat, { targetMax: 0.54 }],
      ];

      // Deduplicate ClearCounter.fbx fetch so it's downloaded only once
      const rawFbxCache = new Map();
      const getRawFbx = (file) => {
        if (!rawFbxCache.has(file)) {
          rawFbxCache.set(file, loadFBX(`${BASE_MODELS}/${file}`));
        }
        return rawFbxCache.get(file);
      };

      await Promise.all(
        specs.map(async ([name, file, mat, normOpts]) => {
          try {
            const loaded = await getRawFbx(file);
            // Clone when sharing same raw FBX (e.g., counter vs counter_blue)
            const instance = loaded.clone(true);
            modelCache.set(name, normalizeModel(instance, mat, normOpts));
          } catch (err) {
            console.warn(`[assets] failed to load ${name} (${file}):`, err?.message || err);
          }
        })
      );

      assetsLoaded = modelCache.size > 0;
      console.info(`[assets] loaded ${modelCache.size}/${specs.length} HD PBR models`);
      readyCallbacks.forEach((cb) => {
        try {
          cb();
        } catch (err) {
          console.error('[assets] ready callback error:', err);
        }
      });
      readyCallbacks.clear();
    } catch (err) {
      console.warn('[assets] PBR asset pack unavailable, using procedural fallback:', err?.message || err);
    }
  })();

  return loadPromise;
}
