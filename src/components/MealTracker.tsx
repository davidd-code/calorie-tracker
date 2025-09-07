import { useState, useRef, useEffect } from 'react';
import { useApp } from '../contexts/AppContext';
import { getDailyNutrition, generateId, calculateFoodEntryNutrition } from '../utils/nutrition';
import type { Food, FoodEntry, MealType } from '../types';

export function MealTracker() {
  const { state, dispatch } = useApp();
  const [expandedMeal, setExpandedMeal] = useState<string | null>(null);
  const [mealForms, setMealForms] = useState<{
    [key: string]: {
      selectedFood: Food | null;
      quantity: string;
      searchTerm: string;
    }
  }>({});

  if (!state.user) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4">Daily Meals</h2>
        <p className="text-gray-600">Please create a profile first to view your meals.</p>
      </div>
    );
  }

  const dailyNutrition = getDailyNutrition(state.foodEntries, state.selectedDate);
  
  const getMealForm = (mealType: string) => {
    return mealForms[mealType] || { selectedFood: null, quantity: '', searchTerm: '' };
  };

  const updateMealForm = (mealType: string, updates: Partial<{ selectedFood: Food | null; quantity: string; searchTerm: string }>) => {
    setMealForms(prev => ({
      ...prev,
      [mealType]: { ...getMealForm(mealType), ...updates }
    }));
  };

  const getFilteredFoods = (searchTerm: string) => {
    return state.foodDatabase.filter(food =>
      food.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (food.brand && food.brand.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  };

  const handleAddFood = (mealType: MealType) => {
    const mealForm = getMealForm(mealType);
    if (!mealForm.selectedFood || !mealForm.quantity || !state.user) return;

    const quantityNum = parseFloat(mealForm.quantity);
    const nutrition = calculateFoodEntryNutrition(mealForm.selectedFood, quantityNum);

    const foodEntry: FoodEntry = {
      id: generateId(),
      foodId: mealForm.selectedFood.id,
      quantity: quantityNum,
      mealType,
      date: state.selectedDate,
      userId: state.user.id,
      calories: nutrition.calories,
      macros: nutrition.macros,
    };

    dispatch({ type: 'ADD_FOOD_ENTRY', payload: foodEntry });
    
    // Reset form for this specific meal
    setMealForms(prev => ({
      ...prev,
      [mealType]: { selectedFood: null, quantity: '', searchTerm: '' }
    }));
    setExpandedMeal(null);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getFoodName = (foodId: string) => {
    const food = state.foodDatabase.find(f => f.id === foodId);
    return food ? food.name : 'Unknown Food';
  };

  const handleDeleteEntry = (entryId: string) => {
    dispatch({ type: 'DELETE_FOOD_ENTRY', payload: entryId });
  };

  const mealTypeNames = {
    breakfast: 'Breakfast',
    lunch: 'Lunch', 
    dinner: 'Dinner',
    snack: 'Snacks'
  };

  const FoodLoggerForm = ({ mealType }: { mealType: MealType }) => {
    const mealForm = getMealForm(mealType);
    const filteredFoods = getFilteredFoods(mealForm.searchTerm);
    const searchInputRef = useRef<HTMLInputElement>(null);
    const quantityInputRef = useRef<HTMLInputElement>(null);
    
    // Focus search input when form first opens
    useEffect(() => {
      if (searchInputRef.current && !mealForm.selectedFood) {
        searchInputRef.current.focus();
      }
    }, [mealForm.selectedFood]);
    
    // Focus quantity input when food is first selected (but don't interfere with typing)
    useEffect(() => {
      if (quantityInputRef.current && mealForm.selectedFood) {
        // Use setTimeout to avoid interfering with the selection process
        setTimeout(() => {
          quantityInputRef.current?.focus();
        }, 100);
      }
    }, [mealForm.selectedFood]);
    
    return (
      <div className="mt-4 p-4 bg-gray-50 rounded-lg border">
        <h4 className="font-medium mb-3">Add Food to {mealTypeNames[mealType]}</h4>
        
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Search Food
            </label>
            <input
              ref={searchInputRef}
              type="text"
              value={mealForm.searchTerm}
              onChange={(e) => updateMealForm(mealType, { searchTerm: e.target.value })}
              placeholder="Search for food..."
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
          </div>

          {mealForm.searchTerm && (
            <div className="max-h-32 overflow-y-auto border border-gray-200 rounded-md">
              {filteredFoods.map((food) => (
                <button
                  key={food.id}
                  type="button"
                  onClick={() => {
                    updateMealForm(mealType, {
                      selectedFood: food,
                      quantity: food.servingSize?.toString() || '100'
                    });
                  }}
                  className={`w-full text-left p-2 hover:bg-gray-50 border-b border-gray-100 last:border-b-0 ${
                    mealForm.selectedFood?.id === food.id ? 'bg-blue-50 border-blue-200' : ''
                  }`}
                >
                  <div className="text-sm font-medium">{food.name}</div>
                  {food.brand && (
                    <div className="text-xs text-gray-600">{food.brand}</div>
                  )}
                  <div className="text-xs text-gray-500">
                    {(food.caloriesPerGram * (food.servingSize || 100)).toFixed(0)} cal per {food.servingSizeName || `${food.servingSize || 100}g`}
                  </div>
                </button>
              ))}
              {filteredFoods.length === 0 && (
                <div className="p-2 text-gray-500 text-center text-sm">
                  No foods found
                </div>
              )}
            </div>
          )}

          {mealForm.selectedFood && (
            <div className="bg-white p-3 rounded-md border">
              <h5 className="font-medium text-sm mb-2">{mealForm.selectedFood.name}</h5>
              <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 mb-2">
                <div>Calories: {mealForm.selectedFood.caloriesPerGram * 100}/100g</div>
                <div>Protein: {mealForm.selectedFood.macros.protein}g/100g</div>
                <div>Carbs: {mealForm.selectedFood.macros.carbs}g/100g</div>
                <div>Fat: {mealForm.selectedFood.macros.fat}g/100g</div>
              </div>
              
              <div className="flex gap-2 items-end">
                <div className="flex-1">
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Quantity (grams)
                  </label>
                  <input
                    ref={quantityInputRef}
                    type="number"
                    step="0.1"
                    value={mealForm.quantity}
                    onChange={(e) => updateMealForm(mealType, { quantity: e.target.value })}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    required
                  />
                </div>
                <button
                  onClick={() => handleAddFood(mealType)}
                  disabled={!mealForm.selectedFood || !mealForm.quantity}
                  className="bg-green-500 hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-2 px-3 rounded-md text-sm"
                >
                  Add
                </button>
              </div>

              {mealForm.quantity && (
                <div className="mt-2 p-2 bg-gray-50 rounded text-xs">
                  <span className="font-medium">For {mealForm.quantity}g:</span>
                  <span className="ml-2">
                    {calculateFoodEntryNutrition(mealForm.selectedFood, parseFloat(mealForm.quantity)).calories} cal,
                    P: {calculateFoodEntryNutrition(mealForm.selectedFood, parseFloat(mealForm.quantity)).macros.protein}g,
                    C: {calculateFoodEntryNutrition(mealForm.selectedFood, parseFloat(mealForm.quantity)).macros.carbs}g,
                    F: {calculateFoodEntryNutrition(mealForm.selectedFood, parseFloat(mealForm.quantity)).macros.fat}g
                  </span>
                </div>
              )}
            </div>
          )}

          <div className="flex gap-2">
            <button
              onClick={() => setExpandedMeal(null)}
              className="text-sm text-gray-600 hover:text-gray-800"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Daily Meals</h2>
        <div className="flex items-center gap-4">
          <button
            onClick={() => {
              const yesterday = new Date(state.selectedDate);
              yesterday.setDate(yesterday.getDate() - 1);
              dispatch({ type: 'SET_SELECTED_DATE', payload: yesterday });
            }}
            className="p-2 rounded-md hover:bg-gray-100"
          >
            ←
          </button>
          <span className="font-medium text-gray-700">
            {formatDate(state.selectedDate)}
          </span>
          <button
            onClick={() => {
              const tomorrow = new Date(state.selectedDate);
              tomorrow.setDate(tomorrow.getDate() + 1);
              dispatch({ type: 'SET_SELECTED_DATE', payload: tomorrow });
            }}
            className="p-2 rounded-md hover:bg-gray-100"
            disabled={new Date(state.selectedDate).toDateString() === new Date().toDateString()}
          >
            →
          </button>
        </div>
      </div>

      <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg">
        <h3 className="font-semibold text-lg mb-2">Daily Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{dailyNutrition.totalCalories}</div>
            <div className="text-sm text-gray-600">Calories</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{dailyNutrition.totalMacros.protein}g</div>
            <div className="text-sm text-gray-600">Protein</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-600">{dailyNutrition.totalMacros.carbs}g</div>
            <div className="text-sm text-gray-600">Carbs</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600">{dailyNutrition.totalMacros.fat}g</div>
            <div className="text-sm text-gray-600">Fat</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">{dailyNutrition.totalMacros.fiber}g</div>
            <div className="text-sm text-gray-600">Fiber</div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {Object.entries(mealTypeNames).map(([mealKey, mealName]) => {
          const mealEntries = dailyNutrition.meals[mealKey as keyof typeof dailyNutrition.meals];
          const mealCalories = mealEntries.reduce((sum, entry) => sum + entry.calories, 0);
          
          return (
            <div key={mealKey} className="border rounded-lg p-4">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-lg font-semibold">{mealName}</h3>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-gray-600">
                    {mealCalories} calories
                  </span>
                  <button
                    onClick={() => setExpandedMeal(expandedMeal === mealKey ? null : mealKey)}
                    className="text-blue-500 hover:text-blue-700 text-sm font-medium"
                  >
                    {expandedMeal === mealKey ? 'Cancel' : '+ Add Food'}
                  </button>
                </div>
              </div>
              
              {mealEntries.length === 0 ? (
                <p className="text-gray-500 text-sm italic">No food logged for this meal</p>
              ) : (
                <div className="space-y-2">
                  {mealEntries.map((entry) => (
                    <div key={entry.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                      <div className="flex-1">
                        <div className="font-medium">{getFoodName(entry.foodId)}</div>
                        <div className="text-sm text-gray-600">
                          {entry.quantity}g • {entry.calories} cal • 
                          P: {entry.macros.protein}g, C: {entry.macros.carbs}g, F: {entry.macros.fat}g
                        </div>
                      </div>
                      <button
                        onClick={() => handleDeleteEntry(entry.id)}
                        className="text-red-500 hover:text-red-700 ml-2 p-1"
                        title="Delete entry"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
              
              {expandedMeal === mealKey && (
                <FoodLoggerForm mealType={mealKey as MealType} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}