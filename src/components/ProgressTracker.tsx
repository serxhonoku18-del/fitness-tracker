import React, { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from 'recharts';

interface ProgressData {
  date: string;
  weight: number;
  caloriesConsumed: number;
  caloriesBurned: number;
}

const STARTING_WEIGHT = 130;
const WEEKLY_GOAL_KG = 2.5;

const ProgressTracker: React.FC = () => {
  const [progressData] = useState<ProgressData[]>([
    { date: '2026-01-01', weight: 130, caloriesConsumed: 2200, caloriesBurned: 1800 },
    { date: '2026-01-08', weight: 128, caloriesConsumed: 2100, caloriesBurned: 1900 },
    { date: '2026-01-15', weight: 126, caloriesConsumed: 2000, caloriesBurned: 2000 },
    { date: '2026-01-22', weight: 124, caloriesConsumed: 1900, caloriesBurned: 2100 },
    { date: '2026-01-29', weight: 122, caloriesConsumed: 1800, caloriesBurned: 2200 },
    { date: '2026-02-05', weight: 120, caloriesConsumed: 1700, caloriesBurned: 2300 },
  ]);

  const [currentWeight, setCurrentWeight] = useState<number>(130);
  const [targetWeight, setTargetWeight] = useState<number>(100);

  const handleCurrentWeightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentWeight(parseFloat(e.target.value) || 0);
  };

  const handleTargetWeightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTargetWeight(parseFloat(e.target.value) || 0);
  };

  const totalLossNeeded = STARTING_WEIGHT - targetWeight;
  const currentLoss = STARTING_WEIGHT - currentWeight;
  const progressPct =
    totalLossNeeded > 0
      ? Math.max(0, Math.min(100, Math.round((currentLoss / totalLossNeeded) * 100)))
      : 0;

  const weeklyRemaining = Math.max(0, WEEKLY_GOAL_KG - currentLoss);
  const last = progressData[progressData.length - 1];
  const dailyDeficit = last.caloriesBurned - last.caloriesConsumed;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Progress Tracker</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="font-bold text-lg mb-2">Current Weight</h3>
          <input
            type="number"
            value={currentWeight}
            onChange={handleCurrentWeightChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-2xl font-bold"
          />
          <p className="text-sm text-green-600 mt-1">
            {currentLoss > 0 ? `-${currentLoss.toFixed(1)}kg from start` : 'No change yet'}
          </p>
        </div>

        <div className="bg-green-50 p-4 rounded-lg">
          <h3 className="font-bold text-lg mb-2">Target Weight</h3>
          <input
            type="number"
            value={targetWeight}
            onChange={handleTargetWeightChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-2xl font-bold"
          />
          <p className="text-sm text-gray-600 mt-1">kg</p>
        </div>

        <div className="bg-purple-50 p-4 rounded-lg">
          <h3 className="font-bold text-lg mb-2">Progress</h3>
          <div className="text-3xl font-bold">{progressPct}%</div>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div
              className="bg-purple-600 h-2 rounded-full"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="font-bold text-lg mb-3">Weight Loss Progress</h3>
        <div style={{ width: '100%', height: 250 }}>
          <ResponsiveContainer>
            <LineChart data={progressData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis domain={['auto', 'auto']} />
              <Tooltip />
              <Line type="monotone" dataKey="weight" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-bold mb-2">Calorie Intake (latest)</h3>
          <p className="text-2xl font-semibold text-blue-600">
            {last.caloriesConsumed} kcal
          </p>
        </div>

        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-bold mb-2">Calorie Burn (latest)</h3>
          <p className="text-2xl font-semibold text-red-600">
            {last.caloriesBurned} kcal
          </p>
        </div>
      </div>

      <div className="bg-yellow-50 p-4 rounded-lg">
        <h3 className="font-bold mb-2">Weekly Summary</h3>
        <p className="mb-2">
          This week's goal: <span className="font-semibold">{WEEKLY_GOAL_KG}kg loss</span>
        </p>
        <p className="mb-2">
          Remaining this week: <span className="font-semibold">{weeklyRemaining.toFixed(1)}kg</span>
        </p>
        <p className="mb-2">
          Latest daily deficit: <span className="font-semibold">{dailyDeficit} kcal</span>
        </p>
        <p className="text-sm italic">Keep going — 30kg target across 12 weeks.</p>
      </div>
    </div>
  );
};

export default ProgressTracker;
