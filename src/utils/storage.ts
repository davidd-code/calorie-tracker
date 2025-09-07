import type { AppState } from '../types';

const STORAGE_KEY = 'calorie-tracker-data';

export function saveToStorage(data: AppState): void {
  try {
    const serializedData = JSON.stringify({
      ...data,
      selectedDate: data.selectedDate.toISOString(),
      user: data.user ? {
        ...data.user,
        createdAt: data.user.createdAt.toISOString(),
        updatedAt: data.user.updatedAt.toISOString(),
      } : null,
      weightEntries: data.weightEntries.map(entry => ({
        ...entry,
        date: entry.date.toISOString(),
      })),
      foodEntries: data.foodEntries.map(entry => ({
        ...entry,
        date: entry.date.toISOString(),
      })),
    });
    localStorage.setItem(STORAGE_KEY, serializedData);
  } catch (error) {
    console.error('Failed to save data to localStorage:', error);
  }
}

export function loadFromStorage(): Partial<AppState> | null {
  try {
    const serializedData = localStorage.getItem(STORAGE_KEY);
    if (!serializedData) return null;

    const data = JSON.parse(serializedData);
    
    return {
      ...data,
      selectedDate: new Date(data.selectedDate),
      user: data.user ? {
        ...data.user,
        createdAt: new Date(data.user.createdAt),
        updatedAt: new Date(data.user.updatedAt),
      } : null,
      weightEntries: data.weightEntries?.map((entry: any) => ({
        ...entry,
        date: new Date(entry.date),
      })) || [],
      foodEntries: data.foodEntries?.map((entry: any) => ({
        ...entry,
        date: new Date(entry.date),
      })) || [],
    };
  } catch (error) {
    console.error('Failed to load data from localStorage:', error);
    return null;
  }
}