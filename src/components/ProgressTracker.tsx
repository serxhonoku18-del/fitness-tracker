import React, { useState } from 'react';
import { Line } from 'react-chartkick';
import 'chart.js';

interface ProgressData {
  date: string;
  weight: number;
  caloriesConsumed: number;
  caloriesBurned: number;
}

const ProgressTracker: React.FC = () => {
  const [progressData, setProgressData] = useState<ProgressData[]>([
    { date: '2026-01-01', weight: 130, caloriesConsumed: 2200, caloriesBurned: 1800 },
    { date: '2026-01-08', weight: 128, caloriesConsumed: 2100, caloriesBurned: 1900 },
    { date: '2026-01-15', weight: 126, caloriesConsumed: 2000, caloriesBurned: 2000 },
    { date: '2026-01-22', weight: 124, caloriesConsumed: 1900, caloriesBurned: 2100 },
    { date: '2026-01-29', weight: 122, caloriesConsumed: 1800, caloriesBurned: 2200 },
    { date: '2026-02-05', weight: 120, caloriesConsumed: 1700, caloriesBurned: 2300 },
  ]);

  const [currentWeight, setCurrentWeight] = useState<number>(130);
  const [targetWeight, setTargetWeight] = useState<number>(100);

  const handleWeightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentWeight(parseFloat(e.target.value) || 0);
  };

  const calculateProgress = () => {
    const totalWeightLoss = 130 - 100; // From starting to target weight
    const currentLoss = 130 - currentWeight;
    return Math.round((currentLoss / totalWeightLoss) * 100);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Progress Tracker</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="font-bold text-lg mb-2">Current Weight</h3>
          <div className="flex items-end">
            <span className="text-3xl font-bold">{currentWeight} <span className="text-lg">kg</span></span>
            <span className="ml-2 text-green-600">-10kg</span>
          </div>
        </div>
        
        <div className="bg-green-50 p-4 rounded-lg">
          <h3 className="font-bold text-lg mb-2">Target Weight</h3>
          <div className="flex items-end">
            <span className="text-3xl font-bold">{targetWeight} <span className="text-lg">kg</span></span>
          </div>
        </div>
        
        <div className="bg-purple-50 p-4 rounded-lg">
          <h3 className="font-bold text-lg mb-2">Progress</h3>
          <div className="flex items-end">
            <span className="text-3xl font-bold">{calculateProgress()}% <span className="text-lg">complete</span></span>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="font-bold text-lg mb-3">Weight Loss Progress</h3>
        <Line data={progressData.map(item => [item.date, item.weight])} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-bold mb-2">Calorie Intake</h3>
          <p className="text-2xl font-semibold text-blue-600">
            {progressData[progressData.length - 1].caloriesConsumed} kcal
          </p>
        </div>
        
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-bold mb-2">Calorie Burn</h3>
          <p className="text-2xl font-semibold text-red-600">
            {progressData[progressData.length - 1].caloriesBurned} kcal
          </p>
        </div>
      </div>

      <div className="bg-yellow-50 p-4 rounded-lg">
        <h3 className="font-bold mb-2">Weekly Summary</h3>
        <p className="mb-2">This week's goal: <span className="font-semibold">5kg loss</span></p>
        <p className="mb-2">Remaining: <span className="font-semibold">{5 - (130 - currentWeight)}kg</span></p>
        <p className="mb-2">Current deficit: <span className="font-semibold">{progressData[progressData.length - 1].caloriesConsumed - progressData[progressData.length - 1].caloriesBurned} kcal</span></p>
        <p className="mb-2">Average weekly loss: <span className="font-semibold">2.5kg</span></p>
        <p className="text-sm italic">Keep up the good work! You're on track for your 30kg goal in 12 weeks.</p>
      </div>
    </div>
  );
};

export default ProgressTracker;