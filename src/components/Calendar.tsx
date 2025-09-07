import { useApp } from '../contexts/AppContext';
import { getDailyNutrition } from '../utils/nutrition';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

type ValuePiece = Date | null;
type Value = ValuePiece | [ValuePiece, ValuePiece];

export function NutritionCalendar() {
  const { state, dispatch } = useApp();
  
  if (!state.user) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4">Nutrition Calendar</h2>
        <p className="text-gray-600">Please create a profile first to view your calendar.</p>
      </div>
    );
  }

  const handleDateChange = (value: Value) => {
    if (value && !Array.isArray(value)) {
      dispatch({ type: 'SET_SELECTED_DATE', payload: value });
    }
  };

  const getDayData = (date: Date) => {
    const dailyNutrition = getDailyNutrition(state.foodEntries, date);
    return dailyNutrition;
  };

  const getCalorieColor = (calories: number) => {
    if (calories === 0) return 'no-data';
    if (calories < 1000) return 'low-calories';
    if (calories < 1500) return 'medium-low-calories';
    if (calories < 2000) return 'good-calories';
    if (calories < 2500) return 'high-calories';
    return 'very-high-calories';
  };

  const tileClassName = ({ date }: { date: Date }) => {
    const dayData = getDayData(date);
    const calorieClass = getCalorieColor(dayData.totalCalories);
    
    const isSelected = date.toDateString() === state.selectedDate.toDateString();
    const isToday = date.toDateString() === new Date().toDateString();
    
    let classes = [`calorie-${calorieClass}`];
    
    if (isSelected) classes.push('selected-date');
    if (isToday) classes.push('today-date');
    
    return classes.join(' ');
  };

  const tileContent = ({ date }: { date: Date }) => {
    const dayData = getDayData(date);
    const hasData = dayData.totalCalories > 0;
    
    if (!hasData) return null;
    
    return (
      <div className="tile-content">
        <div className="calories">{dayData.totalCalories}</div>
        <div className="macros">
          P:{dayData.totalMacros.protein}g C:{dayData.totalMacros.carbs}g
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6">Nutrition Calendar</h2>
      
      <div className="calendar-container">
        <Calendar
          onChange={handleDateChange}
          value={state.selectedDate}
          tileClassName={tileClassName}
          tileContent={tileContent}
          className="nutrition-calendar"
          maxDate={new Date()}
        />
      </div>

      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h4 className="font-semibold mb-2">Legend</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-100 rounded"></div>
            <span>No data</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-100 rounded"></div>
            <span>&lt; 1000 cal</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-100 rounded"></div>
            <span>1000-1500 cal</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-100 rounded"></div>
            <span>1500-2000 cal</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-100 rounded"></div>
            <span>2000-2500 cal</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-purple-100 rounded"></div>
            <span>&gt; 2500 cal</span>
          </div>
        </div>
        <div className="mt-2 text-xs text-gray-600">
          Click any date to view detailed nutrition information for that day
        </div>
      </div>
    </div>
  );
}