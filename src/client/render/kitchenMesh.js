// Full procedural stylized 3D kitchen diorama builder & runtime station sync
import * as THREE from 'three';
import { TILE, TILE_TYPE } from '../../shared/levels.js';
import {
  makeAwningTextures,
  makeConveyorTextures,
  makeCrateTextures,
  makeFloorTileTextures,
  makeSteelTextures,
  makeWoodTextures,
} from './textures.js';
import { createIngredientMesh, createItemMesh, getItemVisualKey } from './foodMesh.js';
import { cloneKitchenAsset, getKitchenAssetSize } from './assets.js';

export function buildKitchenDiorama(levelDef, parsedGrid) {
  const { rows, cols, tiles } = parsedGrid;
  const theme = levelDef.theme;
  const group = new THREE.Group();

  // Procedural PBR texture sets for this theme
  const woodTex = makeWoodTextures(theme.counterTop, 11);
  const floorTex = makeFloorTileTextures(theme.floorA, theme.floorB, 23);
  floorTex.map.repeat.set(cols * 0.5, rows * 0.5);
  floorTex.bumpMap.repeat.set(cols * 0.5, rows * 0.5);
  floorTex.roughnessMap.repeat.set(cols * 0.5, rows * 0.5);
  const steelTex = makeSteelTextures(31);
  const crateTex = makeCrateTextures(44);
  const convTex = makeConveyorTextures();
  const awningTex = makeAwningTextures('#dc2626', '#fff2df');

  // Shared materials (rich beveled PBR look matching reference diorama)
  const baseMat = new THREE.MeshStandardMaterial({ color: theme.counterBase, roughness: 0.58, metalness: 0.06 });
  const baseRecessMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(theme.counterBase).multiplyScalar(0.62),
    roughness: 0.72,
  });
  const basePanelMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(theme.counterBase).multiplyScalar(1.12),
    roughness: 0.52,
  });
  const topWoodMat = new THREE.MeshStandardMaterial({
    map: woodTex.map,
    bumpMap: woodTex.bumpMap,
    bumpScale: 0.032,
    roughnessMap: woodTex.roughnessMap,
    roughness: 0.55,
  });
  const woodEdgeMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(theme.counterTop).multiplyScalar(0.76),
    roughness: 0.65,
  });
  const steelMat = new THREE.MeshStandardMaterial({
    map: steelTex.map,
    bumpMap: steelTex.bumpMap,
    bumpScale: 0.018,
    roughnessMap: steelTex.roughnessMap,
    metalness: 0.86,
    roughness: 0.24,
  });
  const crateMat = new THREE.MeshStandardMaterial({
    map: crateTex.map,
    bumpMap: crateTex.bumpMap,
    bumpScale: 0.045,
    roughness: 0.74,
  });
  const cratePostMat = new THREE.MeshStandardMaterial({ color: '#9c622b', roughness: 0.7 });
  const trimMat = new THREE.MeshStandardMaterial({ color: theme.trimColor, roughness: 0.68 });
  const wallMat = new THREE.MeshStandardMaterial({ color: theme.wallColor, roughness: 0.86 });
  const darkMetalMat = new THREE.MeshStandardMaterial({ color: '#39424e', metalness: 0.55, roughness: 0.42 });
  const castIronMat = new THREE.MeshStandardMaterial({ color: '#1b2028', metalness: 0.65, roughness: 0.45 });
  const ovenGlassMat = new THREE.MeshPhysicalMaterial({
    color: '#171c24',
    roughness: 0.14,
    metalness: 0.2,
    clearcoat: 0.9,
  });
  const brassMat = new THREE.MeshStandardMaterial({ color: '#eab308', metalness: 0.88, roughness: 0.22 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: '#e5edf5', metalness: 0.94, roughness: 0.14 });
  const waterStreamMat = new THREE.MeshBasicMaterial({
    color: '#bde9ff',
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
  });

  // Compute which cardinal direction a station should face (toward nearest walkable FLOOR tile)
  const floorTiles = tiles.filter((ft) => ft.type === TILE_TYPE.FLOOR);
  function getFacingY(tile) {
    let bestD = Infinity;
    let bestDx = 0;
    let bestDz = 1;
    for (const ft of floorTiles) {
      const dx = ft.x - tile.x;
      const dz = ft.z - tile.z;
      const d = dx * dx + dz * dz;
      if (d < bestD) {
        bestD = d;
        bestDx = dx;
        bestDz = dz;
      }
    }
    if (Math.abs(bestDx) > Math.abs(bestDz)) return bestDx > 0 ? Math.PI / 2 : -Math.PI / 2;
    return bestDz >= 0 ? 0 : Math.PI;
  }

  // Helper: adds Blender PBR ClearCounter (falls back to procedural cabinet with beveled drawer & brass pull)
  // Returns the exact top surface Y height so props & items rest flush with zero floating/clipping.
  function addDetailedCabinet(station, withTop = true, variant = 'counter', facingY = 0) {
    const fbx = withTop ? cloneKitchenAsset(variant) : null;
    if (fbx) {
      fbx.rotation.y = facingY;
      station.add(fbx);
      return getKitchenAssetSize(variant)?.y ?? 1.04;
    }

    const body = new THREE.Mesh(new THREE.BoxGeometry(TILE * 0.955, 0.88, TILE * 0.955), baseMat);
    body.position.y = 0.44;
    body.castShadow = true;
    body.receiveShadow = true;
    station.add(body);

    // Recessed dark frame + inner drawer panel + brass handle on front (+Z)
    const recess = new THREE.Mesh(new THREE.BoxGeometry(TILE * 0.82, 0.56, 0.05), baseRecessMat);
    recess.position.set(0, 0.46, TILE * 0.465);
    const panel = new THREE.Mesh(new THREE.BoxGeometry(TILE * 0.72, 0.46, 0.05), basePanelMat);
    panel.position.set(0, 0.46, TILE * 0.478);
    const pull = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.055, 0.07), brassMat);
    pull.position.set(0, 0.56, TILE * 0.51);
    station.add(recess, panel, pull);

    if (withTop) {
      const underLip = new THREE.Mesh(new THREE.BoxGeometry(TILE * 0.98, 0.05, TILE * 0.98), woodEdgeMat);
      underLip.position.y = 0.905;
      const top = new THREE.Mesh(new THREE.BoxGeometry(TILE * 0.988, 0.12, TILE * 0.988), topWoodMat);
      top.position.y = 0.985;
      top.castShadow = true;
      top.receiveShadow = true;
      station.add(underLip, top);
    }
    return 1.04;
  }

  const worldW = cols * TILE;
  const worldD = rows * TILE;

  // --- Floor slab
  const floorGeo = new THREE.BoxGeometry(worldW + 0.6, 0.4, worldD + 0.6);
  const floorMat = new THREE.MeshStandardMaterial({
    map: floorTex.map,
    bumpMap: floorTex.bumpMap,
    bumpScale: 0.025,
    roughnessMap: floorTex.roughnessMap,
    roughness: 0.52,
  });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.position.y = -0.2;
  floor.receiveShadow = true;
  group.add(floor);

  // Warm wooden diorama plinth underneath
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(worldW + 1.6, 1.4, worldD + 1.6),
    new THREE.MeshStandardMaterial({ color: '#3b2416', roughness: 0.8 })
  );
  plinth.position.y = -1.1;
  plinth.receiveShadow = true;
  group.add(plinth);

  // Subtle decorative outer world table/counter background
  const outerGround = new THREE.Mesh(
    new THREE.PlaneGeometry(140, 140),
    new THREE.MeshStandardMaterial({ color: theme.trimColor, roughness: 0.95 })
  );
  outerGround.rotation.x = -Math.PI / 2;
  outerGround.position.y = -1.82;
  group.add(outerGround);

  // --- Sunlit Bistro Back Wall & Windows
  const wallH = 5.4;
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(worldW + 1.4, wallH, 0.45), wallMat);
  backWall.position.set(0, wallH * 0.5 - 0.1, -worldD * 0.5 - 0.45);
  backWall.receiveShadow = true;
  group.add(backWall);

  // Wooden wainscoting trim along lower wall
  const wainscot = new THREE.Mesh(new THREE.BoxGeometry(worldW + 1.45, 1.7, 0.52), trimMat);
  wainscot.position.set(0, 0.78, -worldD * 0.5 - 0.45);
  group.add(wainscot);

  // Sunlit arched windows casting golden warmth
  const winCount = 3;
  const winGlowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(theme.sunColor).multiplyScalar(1.05) });
  for (let i = 0; i < winCount; i++) {
    const wx = ((i - (winCount - 1) / 2) / winCount) * (worldW - 1.5);
    const frame = new THREE.Group();
    frame.position.set(wx, 3.1, -worldD * 0.5 - 0.21);

    const glass = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.2), winGlowMat);
    frame.add(glass);

    const topF = new THREE.Mesh(new THREE.BoxGeometry(2.86, 0.18, 0.18), trimMat);
    topF.position.y = 1.15;
    const botF = topF.clone();
    botF.position.y = -1.15;
    const leftF = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.48, 0.18), trimMat);
    leftF.position.x = -1.34;
    const rightF = leftF.clone();
    rightF.position.x = 1.34;
    const mullionV = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.2, 0.1), trimMat);
    const mullionH = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.08, 0.1), trimMat);
    frame.add(topF, botF, leftF, rightF, mullionV, mullionH);
    group.add(frame);
  }

  // Hanging copper pans & shelf decor on back wall
  const copperMat = new THREE.MeshStandardMaterial({ color: '#d97745', metalness: 0.85, roughness: 0.24 });
  for (const side of [-1, 1]) {
    const rack = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.2, 8), darkMetalMat);
    rack.rotation.z = Math.PI / 2;
    rack.position.set(side * (worldW * 0.34), 3.3, -worldD * 0.5 - 0.08);
    group.add(rack);
    for (let k = -1; k <= 1; k++) {
      const pan = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.21, 0.07, 16), copperMat);
      pan.rotation.x = Math.PI / 2;
      pan.position.set(rack.position.x + k * 0.62, 2.8, rack.position.z);
      group.add(pan);
      const h = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.42, 0.04), darkMetalMat);
      h.position.set(pan.position.x, 3.12, pan.position.z);
      group.add(h);
    }
  }

  // Corner potted herbs for lively cozy silhouette
  const potMat = new THREE.MeshStandardMaterial({ color: '#c2593f', roughness: 0.65 });
  const herbMat = new THREE.MeshStandardMaterial({ color: '#22c55e', roughness: 0.55 });
  for (const sx of [-1, 1]) {
    const plant = new THREE.Group();
    plant.position.set(sx * (worldW * 0.5 + 0.35), 0.15, -worldD * 0.5 - 0.25);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.3, 0.65, 14), potMat);
    pot.position.y = 0.32;
    pot.castShadow = true;
    plant.add(pot);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28, 1), herbMat);
      puff.position.set(Math.cos(a) * 0.18, 0.8 + (i % 2) * 0.16, Math.sin(a) * 0.18);
      puff.castShadow = true;
      plant.add(puff);
    }
    group.add(plant);
  }

  // Warm pendant lamps glowing subtly overhead (non-shadow decorative + bloom accents)
  const lampBulbMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 2.4, 1.3) });
  for (const lx of [-worldW * 0.28, 0, worldW * 0.28]) {
    const lamp = new THREE.Group();
    lamp.position.set(lx, 5.1, -worldD * 0.5 + 0.9);
    const shade = new THREE.Mesh(
      new THREE.ConeGeometry(0.55, 0.45, 16, 1, true),
      new THREE.MeshStandardMaterial({ color: '#2b2d42', roughness: 0.45, side: THREE.DoubleSide })
    );
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), lampBulbMat);
    bulb.position.y = -0.18;
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 2.2, 6), darkMetalMat);
    cord.position.y = 1.2;
    lamp.add(shade, bulb, cord);
    group.add(lamp);
  }

  // --- Stations & Tile visual anchors
  const tileVisuals = [];
  const waterMeshes = [];
  const conveyorMats = [];

  for (let i = 0; i < tiles.length; i++) {
    const t = tiles[i];
    const vis = {
      tile: t,
      itemAnchor: null,
      itemKey: 'none',
      itemMesh: null,
      burnerMat: null,
      knife: null,
      fireGroup: null,
    };

    if (t.type !== TILE_TYPE.FLOOR) {
      const station = new THREE.Group();
      station.position.set(t.x, 0, t.z);
      group.add(station);

      // Deeper contact shadow around station base for grounded Pixar diorama depth
      const cShadow = new THREE.Mesh(
        new THREE.PlaneGeometry(TILE * 1.12, TILE * 1.12),
        new THREE.MeshBasicMaterial({ color: '#140904', transparent: true, opacity: 0.36, depthWrite: false })
      );
      cShadow.rotation.x = -Math.PI / 2;
      cShadow.position.y = 0.012;
      station.add(cShadow);

      const facingY = getFacingY(t);
      let stationTopY = 1.04;

      if (t.type === TILE_TYPE.COUNTER || t.type === TILE_TYPE.PLATE_RETURN) {
        stationTopY = addDetailedCabinet(station, true, 'counter', facingY);

        if (t.type === TILE_TYPE.PLATE_RETURN) {
          const pad = new THREE.Mesh(
            new THREE.CylinderGeometry(0.48, 0.5, 0.05, 24),
            steelMat
          );
          pad.position.y = stationTopY + 0.025;
          pad.receiveShadow = true;
          station.add(pad);
          stationTopY += 0.05;
        }
      } else if (t.type === TILE_TYPE.CRATE) {
        const blueCrateFbx = cloneKitchenAsset('counter_blue');
        if (blueCrateFbx) {
          blueCrateFbx.rotation.y = facingY;
          station.add(blueCrateFbx);
          stationTopY = getKitchenAssetSize('counter_blue')?.y ?? 1.04;
        } else {
          // Fallback: 3D Slatted wooden crate with raised corner posts & beveled rim
          const box = new THREE.Mesh(new THREE.BoxGeometry(TILE * 0.9, 0.92, TILE * 0.9), crateMat);
          box.position.y = 0.46;
          box.castShadow = true;
          box.receiveShadow = true;
          station.add(box);

          // 4 sturdy corner posts
          for (const cx of [-1, 1]) {
            for (const cz of [-1, 1]) {
              const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.98, 0.14), cratePostMat);
              post.position.set(cx * (TILE * 0.42), 0.49, cz * (TILE * 0.42));
              post.castShadow = true;
              station.add(post);
            }
          }
          // Horizontal wooden slats + top rim frame
          for (const sy of [0.22, 0.5, 0.78]) {
            const slat = new THREE.Mesh(new THREE.BoxGeometry(TILE * 0.96, 0.18, TILE * 0.96), crateMat);
            slat.position.y = sy;
            station.add(slat);
          }
          const lidRim = new THREE.Mesh(new THREE.BoxGeometry(TILE * 0.98, 0.09, TILE * 0.98), cratePostMat);
          lidRim.position.y = 0.96;
          lidRim.receiveShadow = true;
          station.add(lidRim);
          stationTopY = 1.01;
        }

        // Glossy ingredient preview on lid
        const preview = createIngredientMesh(t.ingredient, 'raw');
        preview.position.y = stationTopY + 0.01;
        preview.scale.setScalar(1.22);
        station.add(preview);
      } else if (t.type === TILE_TYPE.CHOPPING) {
        const counterY = addDetailedCabinet(station, true, 'counter', facingY);

        const boardFbx = cloneKitchenAsset('board');
        const knifeFbx = cloneKitchenAsset('knife');
        if (boardFbx) {
          boardFbx.position.y = counterY;
          station.add(boardFbx);
          const boardH = getKitchenAssetSize('board')?.y ?? 0.07;
          stationTopY = counterY + boardH;

          if (knifeFbx) {
            const knifeWrap = new THREE.Group();
            knifeWrap.position.set(0.36, stationTopY + 0.02, 0.14);
            knifeWrap.rotation.y = -0.35;
            knifeWrap.add(knifeFbx);
            station.add(knifeWrap);
            vis.knife = knifeWrap;
          }
        } else {
          // Fallback thick cream-oak beveled cutting board
          const board = new THREE.Mesh(
            new THREE.BoxGeometry(TILE * 0.78, 0.065, TILE * 0.62),
            new THREE.MeshStandardMaterial({ color: '#f4dfb8', roughness: 0.6 })
          );
          board.position.y = counterY + 0.035;
          board.castShadow = true;
          board.receiveShadow = true;
          station.add(board);
          stationTopY = counterY + 0.07;

          // Chef knife resting beside the board
          const knifeGroup = new THREE.Group();
          knifeGroup.position.set(0.45, stationTopY + 0.02, 0.16);
          knifeGroup.rotation.y = -0.35;
          const blade = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.02, 0.42), chromeMat);
          const khandle = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.22, 8), castIronMat);
          khandle.rotation.x = Math.PI / 2;
          khandle.position.z = 0.28;
          knifeGroup.add(blade, khandle);
          station.add(knifeGroup);
          vis.knife = knifeGroup;
        }
      } else if (t.type === TILE_TYPE.STOVE) {
        const stoveFbx = cloneKitchenAsset('stove');
        if (stoveFbx) {
          const counterY = addDetailedCabinet(station, true, 'counter', facingY);
          stoveFbx.position.y = counterY;
          stoveFbx.rotation.y = facingY;
          station.add(stoveFbx);
          const stoveH = getKitchenAssetSize('stove')?.y ?? 0.2;
          stationTopY = counterY + stoveH;

          // Subtle glowing burner ring sitting flush atop the sculpted stove burner
          const burnerMat = new THREE.MeshStandardMaterial({
            color: '#1e293b',
            emissive: '#ff5a00',
            emissiveIntensity: 0.55,
            roughness: 0.3,
          });
          const ring = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.032, 10, 24), burnerMat);
          ring.rotation.x = Math.PI / 2;
          ring.position.y = stationTopY + 0.008;
          station.add(ring);
          vis.burnerMat = burnerMat;
        } else {
          const body = new THREE.Mesh(new THREE.BoxGeometry(TILE * 0.96, 0.9, TILE * 0.96), darkMetalMat);
          body.position.y = 0.45;
          body.castShadow = true;
          body.receiveShadow = true;
          station.add(body);

          // Recessed dark glass oven window + silver handle on front
          const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(TILE * 0.82, 0.52, 0.06), castIronMat);
          doorFrame.position.set(0, 0.36, TILE * 0.465);
          const ovenGlass = new THREE.Mesh(new THREE.BoxGeometry(TILE * 0.68, 0.36, 0.06), ovenGlassMat);
          ovenGlass.position.set(0, 0.34, TILE * 0.478);
          const ovenHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, TILE * 0.62, 10), chromeMat);
          ovenHandle.rotation.z = Math.PI / 2;
          ovenHandle.position.set(0, 0.57, TILE * 0.52);
          station.add(doorFrame, ovenGlass, ovenHandle);

          const top = new THREE.Mesh(new THREE.BoxGeometry(TILE * 0.988, 0.14, TILE * 0.988), steelMat);
          top.position.y = 0.97;
          top.castShadow = true;
          top.receiveShadow = true;
          station.add(top);

          // Dark recessed stove well
          const well = new THREE.Mesh(new THREE.BoxGeometry(TILE * 0.78, 0.03, TILE * 0.78), castIronMat);
          well.position.y = 1.035;
          station.add(well);

          // Glowing gas burner ring
          const burnerMat = new THREE.MeshStandardMaterial({
            color: '#1e293b',
            emissive: '#ff5a00',
            emissiveIntensity: 0.65,
            roughness: 0.3,
          });
          const ring = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.045, 10, 24), burnerMat);
          ring.rotation.x = Math.PI / 2;
          ring.position.y = 1.055;
          station.add(ring);
          vis.burnerMat = burnerMat;

          // 4-prong cast-iron cross grates (matching reference screenshot!)
          for (let g = 0; g < 2; g++) {
            const bar = new THREE.Mesh(new THREE.BoxGeometry(TILE * 0.74, 0.045, 0.055), castIronMat);
            bar.position.y = 1.075;
            bar.rotation.y = (g * Math.PI) / 2 + Math.PI / 4;
            station.add(bar);
          }

          // 4 chunky brass/silver control knobs along top control panel
          for (let k = 0; k < 4; k++) {
            const kx = -0.45 + k * 0.3;
            const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.062, 0.07, 12), brassMat);
            knob.rotation.x = Math.PI / 2;
            knob.position.set(kx, 0.76, TILE * 0.5);
            station.add(knob);
          }
          stationTopY = 1.04;
        }
      } else if (t.type === TILE_TYPE.SINK) {
        addDetailedCabinet(station, false);

        // 4 stainless steel rim bars forming a TRUE recessed 3D sink basin!
        const rimH = 0.16;
        const rimW = 0.17;
        const rimY = 0.96;
        const rimN = new THREE.Mesh(new THREE.BoxGeometry(TILE * 0.99, rimH, rimW), steelMat);
        rimN.position.set(0, rimY, -TILE * 0.5 + rimW * 0.5);
        const rimS = rimN.clone();
        rimS.position.z = TILE * 0.5 - rimW * 0.5;
        const rimWMesh = new THREE.Mesh(new THREE.BoxGeometry(rimW, rimH, TILE * 0.99 - rimW * 2), steelMat);
        rimWMesh.position.set(-TILE * 0.5 + rimW * 0.5, rimY, 0);
        const rimEMesh = rimWMesh.clone();
        rimEMesh.position.x = TILE * 0.5 - rimW * 0.5;
        [rimN, rimS, rimWMesh, rimEMesh].forEach((m) => {
          m.castShadow = true;
          m.receiveShadow = true;
          station.add(m);
        });

        // Inner recessed steel walls
        const innerWell = new THREE.Mesh(
          new THREE.BoxGeometry(TILE * 0.72, 0.16, TILE * 0.72),
          new THREE.MeshStandardMaterial({ color: '#6b7d8e', metalness: 0.78, roughness: 0.3 })
        );
        innerWell.position.y = 0.82;
        station.add(innerWell);

        // Animated concentric rippling water shader (proper linear colors so ripples stay crisp blue!)
        const waterMat = new THREE.ShaderMaterial({
          uniforms: { uTime: { value: 0 } },
          vertexShader:
            'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
          fragmentShader: `
            varying vec2 vUv;
            uniform float uTime;
            void main() {
              vec2 c = vUv - vec2(0.5, 0.58);
              float dist = length(c);
              float ripple = sin(dist * 36.0 - uTime * 5.2) * 0.5 + 0.5;
              float ring = smoothstep(0.62, 0.96, ripple) * exp(-dist * 1.9);
              float splash = smoothstep(0.16, 0.0, dist);
              // Proper linear-space blues (converted to sRGB in AgX pipeline)
              vec3 deep = vec3(0.035, 0.19, 0.36);
              vec3 light = vec3(0.11, 0.42, 0.64);
              vec3 foam = vec3(0.65, 0.86, 0.98);
              vec3 col = mix(deep, light, 0.35 + 0.55 * (1.0 - clamp(dist * 1.6, 0.0, 1.0)));
              col = mix(col, foam, clamp(ring * 0.72 + splash * 0.88, 0.0, 1.0));
              gl_FragColor = vec4(col, 1.0);
            }
          `,
        });
        const water = new THREE.Mesh(new THREE.PlaneGeometry(TILE * 0.72, TILE * 0.72), waterMat);
        water.rotation.x = -Math.PI / 2;
        water.position.y = 0.915;
        station.add(water);
        waterMeshes.push(waterMat);

        // Curved gooseneck chrome faucet + translucent pouring water stream!
        const basePlate = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.06, 12), chromeMat);
        basePlate.position.set(0, 1.06, -0.58);
        const riser = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.048, 0.38, 12), chromeMat);
        riser.position.set(0, 1.26, -0.58);
        const arch = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.04, 10, 18, Math.PI), chromeMat);
        arch.rotation.y = Math.PI / 2;
        arch.position.set(0, 1.44, -0.39);
        const stream = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.038, 0.56, 10), waterStreamMat);
        stream.position.set(0, 1.18, -0.2);
        station.add(basePlate, riser, arch, stream);
      } else if (t.type === TILE_TYPE.SERVING) {
        const isLeftSide = t.col === 0;
        const body = new THREE.Mesh(
          new THREE.BoxGeometry(TILE * 0.96, 0.9, TILE * 0.96),
          new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.55 })
        );
        body.position.y = 0.45;
        body.castShadow = true;
        station.add(body);

        const cMat = new THREE.MeshStandardMaterial({
          map: convTex.map.clone(),
          bumpMap: convTex.bumpMap,
          bumpScale: 0.03,
          roughness: 0.65,
        });
        cMat.map.needsUpdate = true;
        if (isLeftSide) {
          cMat.map.repeat.set(-1, 1);
          cMat.map.offset.x = 1;
        }
        const belt = new THREE.Mesh(new THREE.BoxGeometry(TILE * 0.96, 0.14, TILE * 0.96), cMat);
        belt.position.y = 0.97;
        belt.receiveShadow = true;
        station.add(belt);
        conveyorMats.push({ mat: cMat, dir: isLeftSide ? -1 : 1 });

        // Festive striped awning overhead (angled symmetrically outward toward customers)
        const awning = new THREE.Mesh(
          new THREE.BoxGeometry(TILE * 1.1, 0.18, TILE * 1.1),
          new THREE.MeshStandardMaterial({ map: awningTex.map, roughness: 0.5 })
        );
        awning.position.set(0, 2.05, 0);
        awning.rotation.z = isLeftSide ? 0.18 : -0.18;
        awning.castShadow = true;
        station.add(awning);

        // Glowing serve bell
        const bell = new THREE.Mesh(
          new THREE.SphereGeometry(0.14, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5),
          brassMat
        );
        bell.position.set(isLeftSide ? -0.32 : 0.32, 1.04, 0.42);
        station.add(bell);

        // Subtle glowing beacon strip facing inside the kitchen
        const beacon = new THREE.Mesh(
          new THREE.BoxGeometry(0.1, 0.12, TILE * 0.9),
          new THREE.MeshBasicMaterial({ color: new THREE.Color(1.4, 2.8, 1.2) })
        );
        beacon.position.set(isLeftSide ? TILE * 0.44 : -TILE * 0.44, 1.05, 0);
        station.add(beacon);
      } else if (t.type === TILE_TYPE.TRASH) {
        const trashFbx = cloneKitchenAsset('trash');
        if (trashFbx) {
          trashFbx.rotation.y = facingY;
          station.add(trashFbx);
          stationTopY = getKitchenAssetSize('trash')?.y ?? 1.02;
        } else {
          const body = new THREE.Mesh(
            new THREE.CylinderGeometry(0.56, 0.48, 0.92, 16),
            new THREE.MeshStandardMaterial({ color: '#475569', metalness: 0.65, roughness: 0.35 })
          );
          body.position.y = 0.46;
          body.castShadow = true;
          station.add(body);

          const rim = new THREE.Mesh(
            new THREE.TorusGeometry(0.52, 0.06, 8, 20),
            new THREE.MeshStandardMaterial({ color: '#ef4444', roughness: 0.4 })
          );
          rim.rotation.x = Math.PI / 2;
          rim.position.y = 0.94;
          station.add(rim);

          const hole = new THREE.Mesh(
            new THREE.CircleGeometry(0.46, 16),
            new THREE.MeshBasicMaterial({ color: '#0f172a' })
          );
          hole.rotation.x = -Math.PI / 2;
          hole.position.y = 0.935;
          station.add(hole);
        }
      } else if (t.type === TILE_TYPE.CONVEYOR) {
        const body = new THREE.Mesh(
          new THREE.BoxGeometry(TILE * 0.96, 0.88, TILE * 0.96),
          darkMetalMat
        );
        body.position.y = 0.44;
        body.castShadow = true;
        station.add(body);

        const cMat = new THREE.MeshStandardMaterial({
          map: convTex.map.clone(),
          bumpMap: convTex.bumpMap,
          bumpScale: 0.03,
          roughness: 0.65,
        });
        cMat.map.needsUpdate = true;
        const dirSign = t.conveyorDir ? t.conveyorDir.x : 1;
        if (dirSign < 0) {
          cMat.map.repeat.set(-1, 1);
          cMat.map.offset.x = 1;
        }
        const belt = new THREE.Mesh(new THREE.BoxGeometry(TILE * 1.0, 0.14, TILE * 0.92), cMat);
        belt.position.y = 0.96;
        belt.receiveShadow = true;
        station.add(belt);
        conveyorMats.push({ mat: cMat, dir: dirSign });

        // Side guard rails
        for (const sz of [-1, 1]) {
          const rail = new THREE.Mesh(new THREE.BoxGeometry(TILE * 1.0, 0.12, 0.08), brassMat);
          rail.position.set(0, 1.06, sz * 0.46);
          station.add(rail);
        }
      }

      // Item anchor on top of station (flush with measured PBR model top)
      const anchor = new THREE.Group();
      anchor.position.y = stationTopY;
      station.add(anchor);
      vis.itemAnchor = anchor;

      // Dynamic fire flames mesh (hidden unless tile.fire > 0)
      const fireGroup = new THREE.Group();
      fireGroup.position.y = stationTopY + 0.04;
      fireGroup.visible = false;
      const flameMatOuter = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 0.72, 0.1) });
      const flameMatInner = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 2.2, 0.4) });
      for (let f = 0; f < 4; f++) {
        const cone = new THREE.Mesh(
          new THREE.ConeGeometry(0.28 - f * 0.04, 0.85 + f * 0.1, 8),
          f < 2 ? flameMatOuter : flameMatInner
        );
        cone.position.set((f - 1.5) * 0.16, 0.4, (f % 2 ? 0.12 : -0.12));
        fireGroup.add(cone);
      }
      station.add(fireGroup);
      vis.fireGroup = fireGroup;
    }

    tileVisuals.push(vis);
  }

  // Highlight outline ring for active chef's targeted tile
  const targetHighlight = new THREE.Mesh(
    new THREE.RingGeometry(TILE * 0.46, TILE * 0.56, 4),
    new THREE.MeshBasicMaterial({
      color: new THREE.Color(2.2, 1.85, 0.45),
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
    })
  );
  targetHighlight.rotation.x = -Math.PI / 2;
  targetHighlight.rotation.z = Math.PI / 4;
  targetHighlight.position.y = 1.06;
  targetHighlight.visible = false;
  group.add(targetHighlight);

  // Cached dynamic tile state to skip redundant Map rebuilds & key checks on unchanged snapshots
  let lastSnapshotRef = null;
  const cachedDynMap = new Map();

  function syncSnapshot(snapshot, activeTargetTileIdx, time, liveChefs = null) {
    // Always run cheap GPU/uniform animations every frame
    for (const wm of waterMeshes) wm.uniforms.uTime.value = time;
    for (const cm of conveyorMats) {
      cm.mat.map.offset.x = -time * 0.55 * cm.dir;
    }

    const snapChanged = snapshot !== lastSnapshotRef;
    if (snapChanged) {
      lastSnapshotRef = snapshot;
      cachedDynMap.clear();
      if (snapshot && snapshot.tiles) {
        for (let i = 0; i < snapshot.tiles.length; i++) {
          const dt = snapshot.tiles[i];
          cachedDynMap.set(dt.i, dt);
        }
      }
    }

    const chefsForKnife = liveChefs || snapshot?.chefs || null;

    for (let i = 0; i < tileVisuals.length; i++) {
      const vis = tileVisuals[i];
      if (!vis.itemAnchor) continue;
      const dyn = cachedDynMap.get(i);
      const item = dyn ? dyn.item : null;
      const fire = dyn ? dyn.fire : 0;

      if (snapChanged) {
        // Sync item mesh only when snapshot changes
        const nextKey = getItemVisualKey(item);
        if (nextKey !== vis.itemKey) {
          if (vis.itemMesh) {
            vis.itemAnchor.remove(vis.itemMesh);
            vis.itemMesh = null;
          }
          vis.itemKey = nextKey;
          vis.panSlotKey = '';
          if (item) {
            vis.itemMesh = createItemMesh(item, steelTex);
            if (vis.itemMesh) vis.itemAnchor.add(vis.itemMesh);
          }
        }

        // Conveyor smooth slide offset
        if (vis.tile.type === TILE_TYPE.CONVEYOR) {
          const dirX = vis.tile.conveyorDir ? vis.tile.conveyorDir.x : 1;
          vis.itemAnchor.position.x = dyn ? (dyn.cp - 0.1) * dirX * (TILE * 0.45) : 0;
        }

        // Dynamic liquid / patty visual inside pot or pan (cached panSlot key avoids per-frame mesh churn!)
        if (vis.itemMesh && item && (item.kind === 'pot' || item.kind === 'pan')) {
          if (item.kind === 'pot') {
            const liq = vis.itemMesh.getObjectByName('liquid');
            if (liq) {
              const ings = item.ingredients || [];
              liq.visible = ings.length > 0;
              if (ings.length > 0) {
                const isOnion = ings[0].type === 'onion';
                const col = item.burned ? '#1c1917' : isOnion ? '#f59e0b' : '#ef4444';
                liq.material.color.set(col);
                liq.position.y = 0.18 + ings.length * 0.065;
                const isDone = item.cookProgress >= 1 && !item.burned;
                liq.material.emissive.set(isDone ? '#ff7b00' : '#000000');
              }
            }
          } else {
            const slot = vis.itemMesh.getObjectByName('panSlot');
            if (slot) {
              const ings = item.ingredients || [];
              const st = ings.length > 0 ? (item.burned ? 'burned' : item.cookProgress >= 1 ? 'cooked' : 'chopped') : '';
              const nextPanKey = ings.length > 0 ? `${ings[0].type}:${st}` : '';
              if (nextPanKey !== vis.panSlotKey) {
                vis.panSlotKey = nextPanKey;
                slot.clear();
                if (ings.length > 0) {
                  const pm = createIngredientMesh(ings[0].type, st);
                  slot.add(pm);
                }
              }
            }
          }
        }
      }

      // Cheap time-driven emissive pulse on cooked pot liquid
      if (vis.itemMesh && item && item.kind === 'pot' && item.ingredients?.length > 0) {
        const liq = vis.itemMesh.getObjectByName('liquid');
        if (liq) {
          const isDone = item.cookProgress >= 1 && !item.burned;
          liq.material.emissiveIntensity = isDone ? 0.25 + Math.sin(time * 8) * 0.15 : 0;
        }
      }

      // Stove burner glow when actively cooking
      if (vis.burnerMat) {
        const cooking = item && (item.kind === 'pot' || item.kind === 'pan') && item.ingredients.length > 0;
        const warn = item && item.burnProgress > 0.45;
        vis.burnerMat.emissiveIntensity = fire > 0
          ? 2.2
          : warn
            ? 1.5 + Math.sin(time * 16) * 0.8
            : cooking
              ? 1.15 + Math.sin(time * 7) * 0.25
              : 0.28;
      }

      // Knife idle vs chopping animation (uses live/predicted chefs every frame)
      if (vis.knife) {
        let someoneChopping = false;
        if (chefsForKnife) {
          for (let cIdx = 0; cIdx < chefsForKnife.length; cIdx++) {
            const ch = chefsForKnife[cIdx];
            if (ch.chopping && ch.targetTileIndex === i) {
              someoneChopping = true;
              break;
            }
          }
        }
        if (someoneChopping) {
          vis.knife.position.set(0, 1.32 + Math.sin(time * 26) * 0.14, 0.02);
          vis.knife.rotation.set(Math.sin(time * 26) * 0.3, 0, 0);
        } else {
          vis.knife.position.set(0.45, 1.12, 0.16);
          vis.knife.rotation.set(0, -0.35, 0);
        }
      }

      // Fire flame animation
      if (vis.fireGroup) {
        vis.fireGroup.visible = fire > 0;
        if (fire > 0) {
          const s = 0.6 + fire * 0.65;
          vis.fireGroup.scale.set(s, s * (0.9 + Math.sin(time * 18 + i) * 0.22), s);
          vis.fireGroup.rotation.y = time * 4 + i;
        }
      }
    }

    // Target highlight
    if (activeTargetTileIdx >= 0 && tileVisuals[activeTargetTileIdx]) {
      const t = tileVisuals[activeTargetTileIdx].tile;
      targetHighlight.visible = true;
      targetHighlight.position.set(t.x, t.type === TILE_TYPE.CHOPPING ? 1.14 : 1.07, t.z);
      const pulse = 1 + Math.sin(time * 7) * 0.04;
      targetHighlight.scale.set(pulse, pulse, 1);
    } else {
      targetHighlight.visible = false;
    }
  }

  return { group, steelTex, syncSnapshot };
}
