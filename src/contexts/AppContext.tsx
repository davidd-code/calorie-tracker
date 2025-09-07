import React, { createContext, useContext, useReducer, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { AppState, UserProfile, WeightEntry, FoodEntry, Food } from '../types';
import { loadFromStorage, saveToStorage } from '../utils/storage';
import { sampleFoods } from '../data/sampleFoods';

type AppAction =
  | { type: 'SET_USER'; payload: UserProfile | null }
  | { type: 'ADD_WEIGHT_ENTRY'; payload: WeightEntry }
  | { type: 'ADD_FOOD_ENTRY'; payload: FoodEntry }
  | { type: 'DELETE_FOOD_ENTRY'; payload: string }
  | { type: 'SET_SELECTED_DATE'; payload: Date }
  | { type: 'LOAD_DATA'; payload: Partial<AppState> }
  | { type: 'ADD_FOOD_TO_DATABASE'; payload: Food };

const initialState: AppState = {
  user: null,
  weightEntries: [],
  foodDatabase: [],
  foodEntries: [],
  selectedDate: new Date(),
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    
    case 'ADD_WEIGHT_ENTRY':
      return { 
        ...state, 
        weightEntries: [...state.weightEntries, action.payload].sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
        )
      };
    
    case 'ADD_FOOD_ENTRY':
      return { 
        ...state, 
        foodEntries: [...state.foodEntries, action.payload]
      };
    
    case 'DELETE_FOOD_ENTRY':
      return {
        ...state,
        foodEntries: state.foodEntries.filter(entry => entry.id !== action.payload)
      };
    
    case 'SET_SELECTED_DATE':
      return { ...state, selectedDate: action.payload };
    
    case 'LOAD_DATA':
      return { ...state, ...action.payload };
    
    case 'ADD_FOOD_TO_DATABASE':
      // Check if food already exists to prevent duplicates
      const foodExists = state.foodDatabase.some(food => food.id === action.payload.id);
      if (foodExists) {
        return state;
      }
      return {
        ...state,
        foodDatabase: [...state.foodDatabase, action.payload]
      };
    
    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = loadFromStorage();
    if (savedData) {
      dispatch({ type: 'LOAD_DATA', payload: savedData });
    }
  }, []);

  // Initialize sample foods if database is empty (after data is loaded)
  useEffect(() => {
    if (state.foodDatabase.length === 0) {
      sampleFoods.forEach(food => {
        dispatch({ type: 'ADD_FOOD_TO_DATABASE', payload: food });
      });
    }
  }, [state.foodDatabase.length]);

  // Save to localStorage whenever state changes
  useEffect(() => {
    saveToStorage(state);
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}