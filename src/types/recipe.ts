export type RecipeCategory = 'yemek' | 'tatli' | 'meze' | 'salata';
export type CuisineType = 'turkish' | 'world';

export interface Ingredient {
  name: string;
  amount: string;
  unit?: string;
  matched?: boolean;
}

export interface InstructionStep {
  stepNumber: number;
  text: string;
  timerMinutes?: number;
}

export interface NutritionInfo {
  calories: number; // kcal
  protein: number;  // grams
  carbs: number;    // grams
  fat: number;      // grams
  fiber?: number;   // grams
}

export interface Recipe {
  id: string;
  title: string;
  category: RecipeCategory;
  cuisine: CuisineType;
  cuisineOrigin: string; // e.g. "Geleneksel Türk", "İtalyan", "Meksika", "Fransız", "Lübnan", "Ege"
  description: string;
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  difficulty: 'Kolay' | 'Orta' | 'Zor';
  nutrition: NutritionInfo;
  ingredients: Ingredient[];
  instructions: InstructionStep[];
  tips: string[];
  imageUrl?: string;
  tags: string[];
  isDailySpecial?: boolean;
}

export interface DailyMenu {
  id: string;
  date: string;
  mainDish: Recipe;
  dessert: Recipe;
  appetizer: Recipe;
  totalCalories: number;
  chefQuote: string;
}

export interface ImageAnalysisResult {
  detectedIngredients: string[];
  confidence: number;
  description: string;
}
