import { Recipe } from '../types/recipe';
import { MAINS_50 } from './recipes_mains';
import { MAINS_EXTRA_50 } from './recipes_mains_extra';
import { DESSERTS_50 } from './recipes_desserts';
import { DESSERTS_EXTRA_50 } from './recipes_desserts_extra';
import { APPETIZERS_50 } from './recipes_appetizers';
import { APPETIZERS_EXTRA_50 } from './recipes_appetizers_extra';
import { SALADS_30 } from './recipes_salads';

export const MAINS_100: Recipe[] = [...MAINS_50, ...MAINS_EXTRA_50];
export const DESSERTS_100: Recipe[] = [...DESSERTS_50, ...DESSERTS_EXTRA_50];
export const APPETIZERS_100: Recipe[] = [...APPETIZERS_50, ...APPETIZERS_EXTRA_50];
export { SALADS_30 };

// Total 330 recipes across all 4 categories (100 Yemekler, 100 Tatlılar, 100 Mezeler, 30 Salatalar)
export const INITIAL_RECIPES: Recipe[] = [
  ...MAINS_100,
  ...DESSERTS_100,
  ...APPETIZERS_100,
  ...SALADS_30,
];
