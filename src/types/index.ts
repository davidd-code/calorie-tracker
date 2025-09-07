export interface UserProfile {
  id: string;
  name: string;
  weight: number; // kg
  height: number; // cm
  age: number;
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
  gender: 'male' | 'female' | 'other';
  createdAt: Date;
  updatedAt: Date;
}

export interface WeightEntry {
  id: string;
  weight: number; // kg
  date: Date;
  userId: string;
}

export interface Food {
  id: string;
  name: string;
  brand?: string;
  caloriesPerGram: number;
  macros: {
    protein: number; // grams per 100g
    carbs: number;   // grams per 100g
    fat: number;     // grams per 100g
    fiber: number;   // grams per 100g
  };
  servingSize?: number; // grams
  servingSizeName?: string; // e.g., "1 cup", "1 slice"
}

export interface FoodEntry {
  id: string;
  foodId: string;
  quantity: number; // grams
  mealType: MealType;
  date: Date;
  userId: string;
  calories: number;
  macros: {
    protein: number;
    carbs: number;
    fat: number;
    fiber: number;
  };
}

export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';

export interface DailyNutrition {
  date: Date;
  totalCalories: number;
  totalMacros: {
    protein: number;
    carbs: number;
    fat: number;
    fiber: number;
  };
  meals: {
    breakfast: FoodEntry[];
    lunch: FoodEntry[];
    dinner: FoodEntry[];
    snack: FoodEntry[];
  };
}

export interface AppState {
  user: UserProfile | null;
  weightEntries: WeightEntry[];
  foodDatabase: Food[];
  foodEntries: FoodEntry[];
  selectedDate: Date;
}