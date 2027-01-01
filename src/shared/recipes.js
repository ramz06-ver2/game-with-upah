// Shared ingredient & recipe definitions (Zero DOM / Zero Three.js)

export const INGREDIENTS = {
  tomato: {
    id: 'tomato',
    name: 'Tomat',
    color: '#ef4444',
    accent: '#fca5a5',
    choppable: true,
    cookMethod: 'pot',
    chopTime: 1.4,
    cookTime: 9.0,
    burnTime: 11.5,
  },
  onion: {
    id: 'onion',
    name: 'Bawang',
    color: '#f59e0b',
    accent: '#fde68a',
    choppable: true,
    cookMethod: 'pot',
    chopTime: 1.4,
    cookTime: 9.0,
    burnTime: 11.5,
  },
  lettuce: {
    id: 'lettuce',
    name: 'Selada',
    color: '#22c55e',
    accent: '#86efac',
    choppable: true,
    cookMethod: null,
    chopTime: 1.25,
    cookTime: 0,
    burnTime: 0,
  },
  meat: {
    id: 'meat',
    name: 'Daging',
    color: '#b45309',
    accent: '#fdba74',
    choppable: true,
    cookMethod: 'pan',
    chopTime: 1.5,
    cookTime: 8.5,
    burnTime: 11.0,
  },
  bun: {
    id: 'bun',
    name: 'Roti',
    color: '#eab308',
    accent: '#fef08a',
    choppable: false,
    cookMethod: null,
    chopTime: 0,
    cookTime: 0,
    burnTime: 0,
  },
  cheese: {
    id: 'cheese',
    name: 'Keju',
    color: '#facc15',
    accent: '#fef9c3',
    choppable: true,
    cookMethod: null,
    chopTime: 1.2,
    cookTime: 0,
    burnTime: 0,
  },
};

export const RECIPES = {
  tomato_soup: {
    id: 'tomato_soup',
    name: 'Sup Tomat',
    shortName: 'Sup Tomat',
    points: 60,
    timeLimit: 85,
    kind: 'soup',
    soupColor: '#e53935',
    requires: [
      { type: 'tomato', state: 'cooked' },
      { type: 'tomato', state: 'cooked' },
      { type: 'tomato', state: 'cooked' },
    ],
    icons: ['tomato', 'tomato', 'tomato'],
    badgeGradient: ['#ff6b4a', '#d92638'],
  },
  onion_soup: {
    id: 'onion_soup',
    name: 'Sup Bawang',
    shortName: 'Sup Bawang',
    points: 60,
    timeLimit: 85,
    kind: 'soup',
    soupColor: '#e6a23c',
    requires: [
      { type: 'onion', state: 'cooked' },
      { type: 'onion', state: 'cooked' },
      { type: 'onion', state: 'cooked' },
    ],
    icons: ['onion', 'onion', 'onion'],
    badgeGradient: ['#ffb84d', '#d97706'],
  },
  garden_salad: {
    id: 'garden_salad',
    name: 'Salad Segar',
    shortName: 'Salad',
    points: 50,
    timeLimit: 75,
    kind: 'salad',
    requires: [
      { type: 'lettuce', state: 'chopped' },
      { type: 'tomato', state: 'chopped' },
    ],
    icons: ['lettuce', 'tomato'],
    badgeGradient: ['#34d399', '#059669'],
  },
  classic_burger: {
    id: 'classic_burger',
    name: 'Burger Klasik',
    shortName: 'Burger',
    points: 70,
    timeLimit: 90,
    kind: 'burger',
    requires: [
      { type: 'bun', state: 'raw' },
      { type: 'meat', state: 'cooked' },
    ],
    icons: ['bun', 'meat'],
    badgeGradient: ['#f59e0b', '#b45309'],
  },
  cheese_burger: {
    id: 'cheese_burger',
    name: 'Cheeseburger',
    shortName: 'Cheese Brg',
    points: 85,
    timeLimit: 95,
    kind: 'burger',
    requires: [
      { type: 'bun', state: 'raw' },
      { type: 'meat', state: 'cooked' },
      { type: 'cheese', state: 'chopped' },
    ],
    icons: ['bun', 'meat', 'cheese'],
    badgeGradient: ['#fbbf24', '#ea580c'],
  },
  deluxe_burger: {
    id: 'deluxe_burger',
    name: 'Burger Spesial',
    shortName: 'Deluxe Brg',
    points: 110,
    timeLimit: 105,
    kind: 'burger',
    requires: [
      { type: 'bun', state: 'raw' },
      { type: 'meat', state: 'cooked' },
      { type: 'cheese', state: 'chopped' },
      { type: 'lettuce', state: 'chopped' },
      { type: 'tomato', state: 'chopped' },
    ],
    icons: ['bun', 'meat', 'cheese', 'lettuce', 'tomato'],
    badgeGradient: ['#fb7185', '#f59e0b'],
  },
};

export function makeSignature(items) {
  return items
    .map((it) => `${it.type}:${it.state}`)
    .sort()
    .join('|');
}

export function matchPlateToOrder(plate, recipeId) {
  if (!plate || plate.kind !== 'plate' || plate.dirty || !plate.contents.length) return false;
  const recipe = RECIPES[recipeId];
  if (!recipe) return false;
  return makeSignature(plate.contents) === makeSignature(recipe.requires);
}

export function canAddToCookware(cookware, item) {
  if (!cookware || !item || item.kind !== 'ingredient') return false;
  if (cookware.burned) return false;
  if (item.state !== 'chopped') return false;
  const def = INGREDIENTS[item.type];
  if (!def) return false;

  if (cookware.kind === 'pot') {
    if (def.cookMethod !== 'pot') return false;
    if (cookware.ingredients.length >= 3) return false;
    // Allow mixing only same type for clean soup recipes
    if (cookware.ingredients.length > 0 && cookware.ingredients[0].type !== item.type) return false;
    return true;
  }

  if (cookware.kind === 'pan') {
    if (def.cookMethod !== 'pan') return false;
    if (cookware.ingredients.length >= 1) return false;
    return true;
  }

  return false;
}

export function canAddIngredientToPlate(plate, ingType, ingState) {
  if (!plate || plate.kind !== 'plate' || plate.dirty) return false;
  if (ingState === 'burned') return false;

  const isSoupPlate = plate.contents.some((c) => (c.type === 'tomato' || c.type === 'onion') && c.state === 'cooked');
  const isSoupIng = (ingType === 'tomato' || ingType === 'onion') && ingState === 'cooked';

  if (isSoupPlate || isSoupIng) {
    // Only soup ingredients go into a soup bowl, up to 3 of same type
    if (!isSoupIng) return false;
    if (plate.contents.length >= 3) return false;
    if (plate.contents.length > 0 && plate.contents[0].type !== ingType) return false;
    return true;
  }

  // Raw choppable items can't go on a plate (must be chopped or cooked)
  const def = INGREDIENTS[ingType];
  if (!def) return false;
  if (def.choppable && ingState === 'raw') return false;
  if (def.cookMethod === 'pan' && ingState !== 'cooked') return false;

  // Prevent duplicate ingredient of same type in burgers/salads
  if (plate.contents.some((c) => c.type === ingType)) return false;
  if (plate.contents.length >= 5) return false;
  return true;
}

export function canTransferCookwareToPlate(cookware, plate) {
  if (!cookware || !plate || plate.kind !== 'plate' || plate.dirty) return false;
  if (cookware.burned) return false;
  if (cookware.cookProgress < 1) return false;

  if (cookware.kind === 'pot') {
    if (cookware.ingredients.length < 3) return false;
    if (plate.contents.length > 0) return false;
    return true;
  }

  if (cookware.kind === 'pan') {
    if (cookware.ingredients.length < 1) return false;
    const patty = cookware.ingredients[0];
    return canAddIngredientToPlate(plate, patty.type, 'cooked');
  }

  return false;
}

export function getCookTimeForItem(cookware) {
  if (!cookware || !cookware.ingredients.length) return 9.0;
  const def = INGREDIENTS[cookware.ingredients[0].type];
  return def ? def.cookTime : 9.0;
}

export function getBurnTimeForItem(cookware) {
  if (!cookware || !cookware.ingredients.length) return 10.0;
  const def = INGREDIENTS[cookware.ingredients[0].type];
  return def ? def.burnTime : 10.0;
}
