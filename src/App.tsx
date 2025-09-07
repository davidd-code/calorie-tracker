import { useState } from 'react';
import { AppProvider } from './contexts/AppContext';
import { UserProfile } from './components/UserProfile';
import { MealTracker } from './components/MealTracker';
import { NutritionCalendar } from './components/Calendar';

function App() {
  const [activeTab, setActiveTab] = useState('meals');

  const tabs = [
    { id: 'meals', name: 'Daily Meals', icon: '🍽️' },
    { id: 'calendar', name: 'Calendar', icon: '📅' },
    { id: 'profile', name: 'Profile', icon: '👤' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'meals':
        return <MealTracker />;
      case 'calendar':
        return <NutritionCalendar />;
      case 'profile':
        return <UserProfile />;
      default:
        return <MealTracker />;
    }
  };

  return (
    <AppProvider>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Calorie Tracker</h1>
            <p className="text-gray-600">Track your nutrition and reach your health goals</p>
          </header>

          <nav className="mb-6">
            <div className="flex flex-wrap gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    px-4 py-2 rounded-lg font-medium transition-all duration-200
                    ${activeTab === tab.id
                      ? 'bg-blue-500 text-white shadow-md'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                    }
                  `}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.name}
                </button>
              ))}
            </div>
          </nav>

          <main>
            {renderContent()}
          </main>

          <footer className="mt-12 text-center text-sm text-gray-500">
            <p>Track your nutrition • Reach your goals • Stay healthy</p>
          </footer>
        </div>
      </div>
    </AppProvider>
  );
}

export default App;
