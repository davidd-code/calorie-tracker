import type { Food, FoodEntry, DailyNutrition } from '../types';

export function calculateFoodEntryNutrition(food: Food, quantity: number): {
  calories: number;
  macros: { protein: number; carbs: number; fat: number; fiber: number };
} {
  const ratio = quantity / 100; // quantity is in grams, macros are per 100g
  
  return {
    calories: Math.round(food.caloriesPerGram * quantity),
    macros: {
      protein: Math.round(food.macros.protein * ratio * 10) / 10,
      carbs: Math.round(food.macros.carbs * ratio * 10) / 10,
      fat: Math.round(food.macros.fat * ratio * 10) / 10,
      fiber: Math.round(food.macros.fiber * ratio * 10) / 10,
    }
  };
}

export function getDailyNutrition(foodEntries: FoodEntry[], date: Date): DailyNutrition {
  const dayStart = new Date(date);
  dayStart.setHours(0, 0, 0, 0);
  const dayEnd = new Date(date);
  dayEnd.setHours(23, 59, 59, 999);

  const dayEntries = foodEntries.filter(entry => {
    const entryDate = new Date(entry.date);
    return entryDate >= dayStart && entryDate <= dayEnd;
  });

  const meals: DailyNutrition['meals'] = {
    breakfast: [],
    lunch: [],
    dinner: [],
    snack: []
  };

  let totalCalories = 0;
  let totalMacros = { protein: 0, carbs: 0, fat: 0, fiber: 0 };

  dayEntries.forEach(entry => {
    meals[entry.mealType].push(entry);
    totalCalories += entry.calories;
    totalMacros.protein += entry.macros.protein;
    totalMacros.carbs += entry.macros.carbs;
    totalMacros.fat += entry.macros.fat;
    totalMacros.fiber += entry.macros.fiber;
  });

  // Round totals
  totalMacros = {
    protein: Math.round(totalMacros.protein * 10) / 10,
    carbs: Math.round(totalMacros.carbs * 10) / 10,
    fat: Math.round(totalMacros.fat * 10) / 10,
    fiber: Math.round(totalMacros.fiber * 10) / 10,
  };

  return {
    date,
    totalCalories,
    totalMacros,
    meals
  };
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}