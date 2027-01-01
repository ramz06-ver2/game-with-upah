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

  // Shared materials
  const baseMat = new THREE.MeshStandardMaterial({ color: theme.counterBase, roughness: 0.62, metalness: 0.06 });
  const topWoodMat = new THREE.MeshStandardMaterial({
    map: woodTex.map,
    bumpMap: woodTex.bumpMap,
    bumpScale: 0.025,
    roughnessMap: woodTex.roughnessMap,
    roughness: 0.6,
  });
  const steelMat = new THREE.MeshStandardMaterial({
    map: steelTex.map,
    bumpMap: steelTex.bumpMap,
    bumpScale: 0.015,
    roughnessMap: steelTex.roughnessMap,
    metalness: 0.85,
    roughness: 0.28,
  });
  const crateMat = new THREE.MeshStandardMaterial({
    map: crateTex.map,
    bumpMap: crateTex.bumpMap,
    bumpScale: 0.04,
    roughness: 0.78,
  });
  const trimMat = new THREE.MeshStandardMaterial({ color: theme.trimColor, roughness: 0.68 });
  const wallMat = new THREE.MeshStandardMaterial({ color: theme.wallColor, roughness: 0.88 });
  const darkMetalMat = new THREE.MeshStandardMaterial({ color: '#1f2937', metalness: 0.6, roughness: 0.4 });
  const brassMat = new THREE.MeshStandardMaterial({ color: '#eab308', metalness: 0.88, roughness: 0.22 });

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

      if (t.type === TILE_TYPE.COUNTER || t.type === TILE_TYPE.PLATE_RETURN) {
        const body = new THREE.Mesh(new THREE.BoxGeometry(TILE * 0.96, 0.9, TILE * 0.96), baseMat);
        body.position.y = 0.45;
        body.castShadow = true;
        body.receiveShadow = true;
        station.add(body);

        const top = new THREE.Mesh(new THREE.BoxGeometry(TILE * 1.0, 0.14, TILE * 1.0), topWoodMat);
        top.position.y = 0.97;
        top.castShadow = true;
        top.receiveShadow = true;
        station.add(top);

        // Subtle brass drawer pull
        const pull = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 0.06), brassMat);
        pull.position.set(0, 0.62, TILE * 0.49);
        station.add(pull);

        if (t.type === TILE_TYPE.PLATE_RETURN) {
          const pad = new THREE.Mesh(
            new THREE.CylinderGeometry(0.48, 0.48, 0.04, 20),
            new THREE.MeshStandardMaterial({ color: '#64748b', metalness: 0.5, roughness: 0.35 })
          );
          pad.position.y = 1.06;
          station.add(pad);
        }
      } else if (t.type === TILE_TYPE.CRATE) {
        const box = new THREE.Mesh(new THREE.BoxGeometry(TILE * 0.94, 0.96, TILE * 0.94), crateMat);
        box.position.y = 0.48;
        box.castShadow = true;
        box.receiveShadow = true;
        station.add(box);

        // Colored ingredient label plate on lid
        const preview = createIngredientMesh(t.ingredient, 'raw');
        preview.position.y = 0.96;
        preview.scale.setScalar(1.18);
        station.add(preview);
      } else if (t.type === TILE_TYPE.CHOPPING) {
        const body = new THREE.Mesh(new THREE.BoxGeometry(TILE * 0.96, 0.9, TILE * 0.96), baseMat);
        body.position.y = 0.45;
        body.castShadow = true;
        body.receiveShadow = true;
        station.add(body);

        const top = new THREE.Mesh(new THREE.BoxGeometry(TILE * 1.0, 0.14, TILE * 1.0), topWoodMat);
        top.position.y = 0.97;
        top.castShadow = true;
        top.receiveShadow = true;
        station.add(top);

        // Light oak cutting board
        const board = new THREE.Mesh(
          new THREE.BoxGeometry(TILE * 0.78, 0.06, TILE * 0.62),
          new THREE.MeshStandardMaterial({ color: '#f3d8a8', roughness: 0.65 })
        );
        board.position.y = 1.07;
        board.receiveShadow = true;
        station.add(board);

        // Chef knife resting beside the board
        const knifeGroup = new THREE.Group();
        knifeGroup.position.set(0.45, 1.12, 0.16);
        knifeGroup.rotation.y = -0.35;
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.02, 0.42), steelMat);
        const khandle = new THREE.Mesh(
          new THREE.CylinderGeometry(0.03, 0.035, 0.22, 8),
          darkMetalMat
        );
        khandle.rotation.x = Math.PI / 2;
        khandle.position.z = 0.28;
        knifeGroup.add(blade, khandle);
        station.add(knifeGroup);
        vis.knife = knifeGroup;
      } else if (t.type === TILE_TYPE.STOVE) {
        const body = new THREE.Mesh(new THREE.BoxGeometry(TILE * 0.96, 0.9, TILE * 0.96), darkMetalMat);
        body.position.y = 0.45;
        body.castShadow = true;
        body.receiveShadow = true;
        station.add(body);

        const top = new THREE.Mesh(new THREE.BoxGeometry(TILE * 1.0, 0.14, TILE * 1.0), steelMat);
        top.position.y = 0.97;
        top.castShadow = true;
        top.receiveShadow = true;
        station.add(top);

        // Glowing induction / gas burner ring
        const burnerMat = new THREE.MeshStandardMaterial({
          color: '#1e293b',
          emissive: '#ff5500',
          emissiveIntensity: 0.45,
          roughness: 0.3,
        });
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.048, 10, 24), burnerMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.y = 1.05;
        station.add(ring);
        vis.burnerMat = burnerMat;

        // Oven knobs
        for (let k = -1; k <= 1; k++) {
          const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.07, 10), brassMat);
          knob.rotation.x = Math.PI / 2;
          knob.position.set(k * 0.28, 0.72, TILE * 0.5);
          station.add(knob);
        }
      } else if (t.type === TILE_TYPE.SINK) {
        const body = new THREE.Mesh(new THREE.BoxGeometry(TILE * 0.96, 0.9, TILE * 0.96), baseMat);
        body.position.y = 0.45;
        body.castShadow = true;
        station.add(body);

        const top = new THREE.Mesh(new THREE.BoxGeometry(TILE * 1.0, 0.14, TILE * 1.0), steelMat);
        top.position.y = 0.97;
        top.receiveShadow = true;
        station.add(top);

        // Soapy animated water basin
        const waterMat = new THREE.ShaderMaterial({
          uniforms: { uTime: { value: 0 } },
          vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
          fragmentShader: `
            varying vec2 vUv;
            uniform float uTime;
            void main() {
              float w = sin(vUv.x * 18.0 + uTime * 3.0) * 0.5 + cos(vUv.y * 18.0 - uTime * 2.4) * 0.5;
              vec3 deep = vec3(0.14, 0.58, 0.85);
              vec3 foam = vec3(0.82, 0.96, 1.0);
              vec3 col = mix(deep, foam, smoothstep(0.2, 0.9, w * 0.6 + 0.35));
              gl_FragColor = vec4(col, 1.0);
            }
          `,
        });
        const water = new THREE.Mesh(new THREE.PlaneGeometry(TILE * 0.74, TILE * 0.74), waterMat);
        water.rotation.x = -Math.PI / 2;
        water.position.y = 1.05;
        station.add(water);
        waterMeshes.push(waterMat);

        // Chrome faucet
        const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.52, 10), steelMat);
        neck.position.set(0, 1.28, -0.46);
        const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.36, 10), steelMat);
        spout.rotation.x = Math.PI / 2;
        spout.position.set(0, 1.5, -0.32);
        station.add(neck, spout);
      } else if (t.type === TILE_TYPE.SERVING) {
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
        const belt = new THREE.Mesh(new THREE.BoxGeometry(TILE * 0.96, 0.14, TILE * 0.96), cMat);
        belt.position.y = 0.97;
        belt.receiveShadow = true;
        station.add(belt);
        conveyorMats.push({ mat: cMat, dir: 1 });

        // Festive striped awning overhead
        const awning = new THREE.Mesh(
          new THREE.BoxGeometry(TILE * 1.1, 0.18, TILE * 1.1),
          new THREE.MeshStandardMaterial({ map: awningTex.map, roughness: 0.5 })
        );
        awning.position.set(0, 2.05, 0);
        awning.rotation.z = -0.18;
        awning.castShadow = true;
        station.add(awning);

        // Glowing serve bell
        const bell = new THREE.Mesh(
          new THREE.SphereGeometry(0.14, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5),
          brassMat
        );
        bell.position.set(0.32, 1.04, 0.42);
        station.add(bell);

        // Subtle glowing beacon strip
        const beacon = new THREE.Mesh(
          new THREE.BoxGeometry(0.1, 0.12, TILE * 0.9),
          new THREE.MeshBasicMaterial({ color: new THREE.Color(1.4, 2.8, 1.2) })
        );
        beacon.position.set(-TILE * 0.44, 1.05, 0);
        station.add(beacon);
      } else if (t.type === TILE_TYPE.TRASH) {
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

      // Item anchor on top of station
      const anchor = new THREE.Group();
      anchor.position.y = t.type === TILE_TYPE.CHOPPING ? 1.11 : 1.04;
      station.add(anchor);
      vis.itemAnchor = anchor;

      // Dynamic fire flames mesh (hidden unless tile.fire > 0)
      const fireGroup = new THREE.Group();
      fireGroup.position.y = 1.1;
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

  function syncSnapshot(snapshot, activeTargetTileIdx, time) {
    // Animate sink water & conveyor belts
    for (const wm of waterMeshes) wm.uniforms.uTime.value = time;
    for (const cm of conveyorMats) {
      cm.mat.map.offset.x = -time * 0.55 * cm.dir;
    }

    // Index dynamic tiles from snapshot
    const dynMap = new Map();
    if (snapshot && snapshot.tiles) {
      for (const dt of snapshot.tiles) dynMap.set(dt.i, dt);
    }

    for (let i = 0; i < tileVisuals.length; i++) {
      const vis = tileVisuals[i];
      if (!vis.itemAnchor) continue;
      const dyn = dynMap.get(i);
      const item = dyn ? dyn.item : null;
      const fire = dyn ? dyn.fire : 0;

      // Sync item mesh
      const nextKey = getItemVisualKey(item);
      if (nextKey !== vis.itemKey) {
        if (vis.itemMesh) {
          vis.itemAnchor.remove(vis.itemMesh);
          vis.itemMesh = null;
        }
        vis.itemKey = nextKey;
        if (item) {
          vis.itemMesh = createItemMesh(item, steelTex);
          if (vis.itemMesh) vis.itemAnchor.add(vis.itemMesh);
        }
      }

      // Conveyor smooth slide offset
      if (vis.tile.type === TILE_TYPE.CONVEYOR && dyn) {
        const dirX = vis.tile.conveyorDir ? vis.tile.conveyorDir.x : 1;
        vis.itemAnchor.position.x = (dyn.cp - 0.1) * dirX * (TILE * 0.45);
      }

      // Dynamic liquid / patty visual inside pot or pan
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
              liq.material.emissiveIntensity = isDone ? 0.25 + Math.sin(time * 8) * 0.15 : 0;
            }
          }
        } else {
          const slot = vis.itemMesh.getObjectByName('panSlot');
          if (slot) {
            slot.clear();
            const ings = item.ingredients || [];
            if (ings.length > 0) {
              const st = item.burned ? 'burned' : item.cookProgress >= 1 ? 'cooked' : 'chopped';
              const pm = createIngredientMesh(ings[0].type, st);
              slot.add(pm);
            }
          }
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

      // Knife idle vs chopping animation
      if (vis.knife) {
        const someoneChopping =
          snapshot && snapshot.chefs && snapshot.chefs.some((c) => c.chopping && c.targetTileIndex === i);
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
