# Calorie Tracker Application

A comprehensive web application for tracking daily calorie intake and nutritional information. Built with React, TypeScript, and Tailwind CSS.

## Features

### 🍽️ Daily Meal Tracking
- Log food for breakfast, lunch, dinner, and snacks
- View complete daily nutrition summary
- Delete individual food entries
- Navigate between different days

### ➕ Food Logging
- Search through a database of foods with nutritional information
- Add custom quantities for any food item
- Automatic calorie and macro calculation
- Smart meal type suggestions based on current time

### 📅 Nutrition Calendar
- Monthly view of your nutrition data
- Color-coded days based on calorie intake
- Quick navigation between months
- Visual overview of your nutrition patterns

### 👤 User Profile Management
- Set up personal information (name, weight, height, age)
- Track weight changes over time
- Calculate BMI automatically
- Configure activity level and gender

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone or download the project
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

## How to Use

### 1. Set Up Your Profile
- Click on the "Profile" tab
- Fill in your personal information (weight, height, age, etc.)
- This information helps calculate BMI and track progress

### 2. Log Your First Meal
- Go to the "Log Food" tab
- Select your meal type (breakfast, lunch, dinner, snack)
- Search for a food item from the database
- Enter the quantity in grams
- Review the nutrition information and click "Add to [Meal]"

### 3. View Your Daily Meals
- The "Daily Meals" tab shows all food logged for the selected day
- See your complete daily nutrition summary
- Navigate between days using the arrow buttons
- Remove individual food entries if needed

### 4. Track Your Progress
- Use the "Calendar" view to see your nutrition patterns over time
- Days are color-coded based on calorie intake:
  - Gray: No data logged
  - Red: Under 1000 calories
  - Yellow: 1000-1500 calories
  - Green: 1500-2000 calories (healthy range)
  - Blue: 2000-2500 calories
  - Purple: Over 2500 calories

### 5. Monitor Weight Changes
- In your profile, use the "Log New Weight" section
- Track weight changes over time
- View recent weight entries

## Food Database

The app comes with a starter database of common foods including:
- Chicken breast, salmon, eggs
- Brown rice, oatmeal
- Fruits like bananas
- Vegetables like broccoli
- Nuts like almonds

Each food item includes:
- Calories per gram
- Protein, carbohydrates, fat, and fiber content
- Common serving sizes

## Data Storage

All data is stored locally in your browser using localStorage. Your information includes:
- User profile and weight history
- All food entries and meal logs
- Food database (including any custom additions)

**Note:** Data is only stored locally and will be lost if you clear your browser data.

## Technical Details

### Built With
- **React 18** - UI framework
- **TypeScript** - Type safety and better development experience
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and development server

### Architecture
- **Context API** - Global state management
- **useReducer** - Complex state logic management
- **localStorage** - Client-side data persistence
- **Component-based** - Modular and reusable UI components

## Future Enhancements

Potential features that could be added:
- Custom food creation
- Barcode scanning
- Recipe management
- Goal setting and progress tracking
- Data export/import
- Multiple user support
- Cloud synchronization
- Mobile app version

## Development

### Project Structure
```
src/
├── components/        # React components
├── contexts/         # React contexts for state management
├── data/            # Sample data and constants
├── types/           # TypeScript type definitions
└── utils/           # Utility functions
```

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint (if configured)

## License

This is a sample application created for demonstration purposes.
