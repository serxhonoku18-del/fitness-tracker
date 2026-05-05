import React from 'react';
import './App.css';
import CalorieCalculator from './components/CalorieCalculator';
import WorkoutRoutines from './components/WorkoutRoutines';
import ProgressTracker from './components/ProgressTracker';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Fitness Tracker</h1>
          <p className="text-gray-600">Track your calorie intake, workouts, and progress</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2">
            <CalorieCalculator />
          </div>
          <div>
            <ProgressTracker />
          </div>
        </div>

        <div className="mb-6">
          <WorkoutRoutines />
        </div>
      </div>
    </div>
  );
}

export default App;
