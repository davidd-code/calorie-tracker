import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import type { UserProfile as UserProfileType, WeightEntry } from '../types';
import { generateId } from '../utils/nutrition';

export function UserProfile() {
  const { state, dispatch } = useApp();
  const [isEditing, setIsEditing] = useState(!state.user);
  const [newWeight, setNewWeight] = useState('');
  
  const [formData, setFormData] = useState({
    name: state.user?.name || '',
    weight: state.user?.weight.toString() || '',
    height: state.user?.height.toString() || '',
    age: state.user?.age.toString() || '',
    activityLevel: state.user?.activityLevel || 'moderate' as const,
    gender: state.user?.gender || 'other' as const,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const now = new Date();
    const userData: UserProfileType = {
      id: state.user?.id || generateId(),
      name: formData.name,
      weight: parseFloat(formData.weight),
      height: parseFloat(formData.height),
      age: parseInt(formData.age),
      activityLevel: formData.activityLevel,
      gender: formData.gender,
      createdAt: state.user?.createdAt || now,
      updatedAt: now,
    };

    dispatch({ type: 'SET_USER', payload: userData });
    setIsEditing(false);
  };

  const handleAddWeight = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWeight || !state.user) return;

    const weightEntry: WeightEntry = {
      id: generateId(),
      weight: parseFloat(newWeight),
      date: new Date(),
      userId: state.user.id,
    };

    dispatch({ type: 'ADD_WEIGHT_ENTRY', payload: weightEntry });
    setNewWeight('');
  };

  const latestWeight = state.weightEntries[0];

  if (!state.user && !isEditing) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4">Welcome!</h2>
        <p className="text-gray-600 mb-4">Let's set up your profile to get started tracking your nutrition.</p>
        <button
          onClick={() => setIsEditing(true)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg"
        >
          Create Profile
        </button>
      </div>
    );
  }

  if (isEditing) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4">
          {state.user ? 'Edit Profile' : 'Create Profile'}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Weight (kg)
              </label>
              <input
                type="number"
                step="0.1"
                value={formData.weight}
                onChange={(e) => setFormData(prev => ({ ...prev, weight: e.target.value }))}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Height (cm)
              </label>
              <input
                type="number"
                value={formData.height}
                onChange={(e) => setFormData(prev => ({ ...prev, height: e.target.value }))}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Age
              </label>
              <input
                type="number"
                value={formData.age}
                onChange={(e) => setFormData(prev => ({ ...prev, age: e.target.value }))}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Gender
              </label>
              <select
                value={formData.gender}
                onChange={(e) => setFormData(prev => ({ ...prev, gender: e.target.value as any }))}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Activity Level
              </label>
              <select
                value={formData.activityLevel}
                onChange={(e) => setFormData(prev => ({ ...prev, activityLevel: e.target.value as any }))}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="sedentary">Sedentary</option>
                <option value="light">Light Activity</option>
                <option value="moderate">Moderate Activity</option>
                <option value="active">Active</option>
                <option value="very_active">Very Active</option>
              </select>
            </div>
          </div>
          
          <div className="flex gap-2">
            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg"
            >
              {state.user ? 'Save Changes' : 'Create Profile'}
            </button>
            {state.user && (
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-start mb-4">
        <h2 className="text-2xl font-bold">Profile</h2>
        <button
          onClick={() => setIsEditing(true)}
          className="text-blue-500 hover:text-blue-700 text-sm"
        >
          Edit
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <div>
            <span className="text-gray-600">Name:</span>
            <span className="ml-2 font-medium">{state.user?.name}</span>
          </div>
          <div>
            <span className="text-gray-600">Current Weight:</span>
            <span className="ml-2 font-medium">
              {latestWeight ? `${latestWeight.weight} kg` : `${state.user?.weight} kg`}
            </span>
          </div>
          <div>
            <span className="text-gray-600">Height:</span>
            <span className="ml-2 font-medium">{state.user?.height} cm</span>
          </div>
          <div>
            <span className="text-gray-600">Age:</span>
            <span className="ml-2 font-medium">{state.user?.age} years</span>
          </div>
        </div>
        
        <div className="space-y-3">
          <div>
            <span className="text-gray-600">Gender:</span>
            <span className="ml-2 font-medium capitalize">{state.user?.gender}</span>
          </div>
          <div>
            <span className="text-gray-600">Activity Level:</span>
            <span className="ml-2 font-medium capitalize">
              {state.user?.activityLevel.replace('_', ' ')}
            </span>
          </div>
          {state.user?.height && (latestWeight?.weight || state.user?.weight) && (
            <div>
              <span className="text-gray-600">BMI:</span>
              <span className="ml-2 font-medium">
                {(
                  (latestWeight?.weight || state.user.weight) /
                  Math.pow(state.user.height / 100, 2)
                ).toFixed(1)}
              </span>
            </div>
          )}
        </div>
      </div>
      
      <div className="mt-6 pt-6 border-t border-gray-200">
        <h3 className="text-lg font-semibold mb-3">Log New Weight</h3>
        <form onSubmit={handleAddWeight} className="flex gap-2 items-end">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Weight (kg)
            </label>
            <input
              type="number"
              step="0.1"
              value={newWeight}
              onChange={(e) => setNewWeight(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter current weight"
            />
          </div>
          <button
            type="submit"
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            Log Weight
          </button>
        </form>
        
        {state.weightEntries.length > 0 && (
          <div className="mt-4">
            <h4 className="font-medium mb-2">Recent Weight Entries</h4>
            <div className="space-y-1 max-h-32 overflow-y-auto">
              {state.weightEntries.slice(0, 5).map((entry) => (
                <div key={entry.id} className="flex justify-between text-sm">
                  <span>{new Date(entry.date).toLocaleDateString()}</span>
                  <span>{entry.weight} kg</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}