import type { Food } from '../types';

export const sampleFoods: Food[] = [
  {
    id: '1',
    name: 'Chicken Breast',
    brand: 'Generic',
    caloriesPerGram: 1.65,
    macros: {
      protein: 31,
      carbs: 0,
      fat: 3.6,
      fiber: 0
    },
    servingSize: 100,
    servingSizeName: '100g'
  },
  {
    id: '2',
    name: 'Brown Rice',
    brand: 'Generic',
    caloriesPerGram: 1.12,
    macros: {
      protein: 2.6,
      carbs: 23,
      fat: 0.9,
      fiber: 1.8
    },
    servingSize: 100,
    servingSizeName: '1/2 cup cooked'
  },
  {
    id: '3',
    name: 'Broccoli',
    brand: 'Generic',
    caloriesPerGram: 0.34,
    macros: {
      protein: 2.8,
      carbs: 7,
      fat: 0.4,
      fiber: 2.6
    },
    servingSize: 100,
    servingSizeName: '1 cup chopped'
  },
  {
    id: '4',
    name: 'Banana',
    brand: 'Generic',
    caloriesPerGram: 0.89,
    macros: {
      protein: 1.1,
      carbs: 23,
      fat: 0.3,
      fiber: 2.6
    },
    servingSize: 120,
    servingSizeName: '1 medium banana'
  },
  {
    id: '5',
    name: 'Eggs',
    brand: 'Generic',
    caloriesPerGram: 1.55,
    macros: {
      protein: 13,
      carbs: 1.1,
      fat: 11,
      fiber: 0
    },
    servingSize: 50,
    servingSizeName: '1 large egg'
  },
  {
    id: '6',
    name: 'Oatmeal',
    brand: 'Generic',
    caloriesPerGram: 3.89,
    macros: {
      protein: 17,
      carbs: 66,
      fat: 7,
      fiber: 11
    },
    servingSize: 40,
    servingSizeName: '1/2 cup dry'
  },
  {
    id: '7',
    name: 'Almonds',
    brand: 'Generic',
    caloriesPerGram: 5.79,
    macros: {
      protein: 21,
      carbs: 22,
      fat: 50,
      fiber: 12
    },
    servingSize: 28,
    servingSizeName: '1 oz (23 almonds)'
  },
  {
    id: '8',
    name: 'Salmon',
    brand: 'Generic',
    caloriesPerGram: 2.08,
    macros: {
      protein: 25,
      carbs: 0,
      fat: 12,
      fiber: 0
    },
    servingSize: 100,
    servingSizeName: '100g fillet'
  }
];