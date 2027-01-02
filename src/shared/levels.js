// Shared kitchen stage definitions (Zero DOM / Zero Three.js)

export const TILE = 1.6;

export const TILE_TYPE = {
  FLOOR: 'floor',
  COUNTER: 'counter',
  CRATE: 'crate',
  CHOPPING: 'chopping',
  STOVE: 'stove',
  SERVING: 'serving',
  PLATE_RETURN: 'plate_return',
  SINK: 'sink',
  TRASH: 'trash',
  CONVEYOR: 'conveyor',
};

// Legend for ASCII maps:
// . = floor
// # = counter
// C = chopping board
// S = stove with pot (soup)
// F = stove with pan (fry/burger)
// T = tomato crate
// O = onion crate
// L = lettuce crate
// M = meat crate
// B = bun crate
// H = cheese crate
// P = counter starting with clean plate
// E = counter starting with fire extinguisher
// > = conveyor right
// < = conveyor left
// V = serving window (deliver orders)
// R = plate return (dirty plates spawn here)
// W = sink (wash dirty plates)
// X = trash bin
const CHAR_MAP = {
  '.': { type: TILE_TYPE.FLOOR },
  '#': { type: TILE_TYPE.COUNTER },
  'C': { type: TILE_TYPE.CHOPPING },
  'S': { type: TILE_TYPE.STOVE, initial: 'pot' },
  'F': { type: TILE_TYPE.STOVE, initial: 'pan' },
  'T': { type: TILE_TYPE.CRATE, ingredient: 'tomato' },
  'O': { type: TILE_TYPE.CRATE, ingredient: 'onion' },
  'L': { type: TILE_TYPE.CRATE, ingredient: 'lettuce' },
  'M': { type: TILE_TYPE.CRATE, ingredient: 'meat' },
  'B': { type: TILE_TYPE.CRATE, ingredient: 'bun' },
  'H': { type: TILE_TYPE.CRATE, ingredient: 'cheese' },
  'P': { type: TILE_TYPE.COUNTER, initial: 'plate' },
  'E': { type: TILE_TYPE.COUNTER, initial: 'extinguisher' },
  '>': { type: TILE_TYPE.CONVEYOR, conveyorDir: { x: 1, z: 0 } },
  '<': { type: TILE_TYPE.CONVEYOR, conveyorDir: { x: -1, z: 0 } },
  'V': { type: TILE_TYPE.SERVING },
  'R': { type: TILE_TYPE.PLATE_RETURN },
  'W': { type: TILE_TYPE.SINK },
  'X': { type: TILE_TYPE.TRASH },
};

export const LEVEL_DEFS = [
  {
    id: 'bistro_sunlit',
    name: 'Bistro Matahari',
    subtitle: 'Sup & Salad Klasik',
    difficulty: 1,
    duration: 180,
    targetOrders: { normal: 6, hard: 10 },
    starThresholds: [140, 280, 420],
    recipes: ['tomato_soup', 'onion_soup', 'garden_salad'],
    orderInterval: 17,
    cookSpeedMult: 1.0,
    theme: {
      name: 'sunlit',
      skyTop: '#ffefd5',
      skyBottom: '#e76f51',
      wallColor: '#e4be92',
      trimColor: '#6d3e24',
      floorA: '#fcead2',
      floorB: '#e38d5b',
      counterBase: '#255c43',
      counterTop: '#d29952',
      sunColor: '#ffe7be',
      sunIntensity: 1.42,
      fillColor: '#7ca2e0',
      fillIntensity: 0.25,
      hemiSky: '#ffefd4',
      hemiGround: '#593722',
      accentGradient: ['#f97316', '#e11d48'],
    },
    grid: [
      '#T#O#L#S#S#',
      '#.........#',
      'C.........P',
      'C.........P',
      'V.........V',
      'X.........R',
      '#W#W#P#PE##',
    ],
    spawns: [
      { col: 3.5, row: 2.5 },
      { col: 7.5, row: 2.5 },
      { col: 3.5, row: 4.5 },
      { col: 7.5, row: 4.5 },
    ],
  },
  {
    id: 'burger_express',
    name: 'Burger Express',
    subtitle: 'Sabuk Conveyor Cepat',
    difficulty: 2,
    duration: 180,
    targetOrders: { normal: 7, hard: 11 },
    starThresholds: [170, 340, 500],
    recipes: ['classic_burger', 'cheese_burger', 'deluxe_burger'],
    orderInterval: 16,
    cookSpeedMult: 1.12,
    theme: {
      name: 'diner',
      skyTop: '#dbeafe',
      skyBottom: '#f87171',
      wallColor: '#b8cbe0',
      trimColor: '#132743',
      floorA: '#d9e2ec',
      floorB: '#0284c7',
      counterBase: '#9a3412',
      counterTop: '#c68a47',
      sunColor: '#ffe9c2',
      sunIntensity: 1.28,
      fillColor: '#60a5fa',
      fillIntensity: 0.24,
      hemiSky: '#dbeafe',
      hemiGround: '#3d2c32',
      accentGradient: ['#06b6d4', '#ea580c'],
    },
    grid: [
      '#B#M#H#L#T##',
      '#..........#',
      'C...>>>>...F',
      'C...<<<<...F',
      'V..........V',
      'X..........R',
      '#W#W#P#P#PE#',
    ],
    spawns: [
      { col: 2.5, row: 1.8 },
      { col: 8.5, row: 1.8 },
      { col: 2.5, row: 4.6 },
      { col: 8.5, row: 4.6 },
    ],
  },
  {
    id: 'inferno_split',
    name: 'Dapur Api Nusantara',
    subtitle: 'Pulau Terbelah & Lempar',
    difficulty: 3,
    duration: 180,
    targetOrders: { normal: 8, hard: 12 },
    starThresholds: [190, 380, 560],
    recipes: ['tomato_soup', 'garden_salad', 'cheese_burger', 'deluxe_burger'],
    orderInterval: 15,
    cookSpeedMult: 1.28,
    theme: {
      name: 'sunset',
      skyTop: '#fca5a5',
      skyBottom: '#6d28d9',
      wallColor: '#cfab99',
      trimColor: '#361119',
      floorA: '#dbb895',
      floorB: '#581c3a',
      counterBase: '#1f2937',
      counterTop: '#b07239',
      sunColor: '#ffbe7d',
      sunIntensity: 1.38,
      fillColor: '#8b5cf6',
      fillIntensity: 0.26,
      hemiSky: '#ffd9b3',
      hemiGround: '#2f1423',
      accentGradient: ['#e11d48', '#7c3aed'],
    },
    grid: [
      '#T#O#L#M#B#H',
      '#..........#',
      'C....##....S',
      'C....##....F',
      'E....##....F',
      'V..........V',
      'R....PP....#',
      '#W#W#X##P#P#',
    ],
    spawns: [
      { col: 2.5, row: 2.5 },
      { col: 8.5, row: 2.5 },
      { col: 2.5, row: 5.0 },
      { col: 8.5, row: 5.0 },
    ],
  },
];

export const LEVEL_MAP = Object.fromEntries(LEVEL_DEFS.map((l) => [l.id, l]));

export function parseLevelGrid(levelDef, difficultyMode = 'normal') {
  const rows = levelDef.grid.length;
  const cols = levelDef.grid[0].length;
  const tiles = [];

  for (let r = 0; r < rows; r++) {
    const line = levelDef.grid[r];
    for (let c = 0; c < cols; c++) {
      const ch = line[c] || '#';
      const spec = CHAR_MAP[ch] || { type: TILE_TYPE.COUNTER };
      tiles.push({
        col: c,
        row: r,
        x: (c - (cols - 1) / 2) * TILE,
        z: (r - (rows - 1) / 2) * TILE,
        type: spec.type,
        ingredient: spec.ingredient || null,
        conveyorDir: spec.conveyorDir || null,
        initial: spec.initial || null,
        item: null,
        fire: 0,
        fireSpreadTimer: 0,
        conveyorProgress: 0,
      });
    }
  }

  // Normal mode = 1 serving window (keep rightmost); Hard mode = 2 serving windows (left + right)
  if (difficultyMode !== 'hard') {
    const serveIndices = [];
    for (let i = 0; i < tiles.length; i++) {
      if (tiles[i].type === TILE_TYPE.SERVING) serveIndices.push(i);
    }
    if (serveIndices.length > 1) {
      let keepIdx = serveIndices[serveIndices.length - 1];
      for (const idx of serveIndices) {
        if (tiles[idx].col > tiles[keepIdx].col) keepIdx = idx;
      }
      for (const idx of serveIndices) {
        if (idx !== keepIdx) tiles[idx].type = TILE_TYPE.COUNTER;
      }
    }
  }

  return { rows, cols, tiles };
}

export function gridToWorld(col, row, cols, rows) {
  return {
    x: (col - (cols - 1) / 2) * TILE,
    z: (row - (rows - 1) / 2) * TILE,
  };
}
