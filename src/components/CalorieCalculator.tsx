import React, { useMemo, useState } from 'react';
import {
  calculateBMR,
  calculateTDEE,
  calculateCalorieDeficit,
  calculateMacronutrients,
} from '../utils/calculations';

type Gender = 'male' | 'female';

interface UserStats {
  age: number;
  weight: number;
  height: number;
  gender: Gender;
}

const ACTIVITY_LEVEL = 1.55;
const WEIGHT_LOSS_GOAL_KG = 30;
const TIMEFRAME_WEEKS = 12;

const CalorieCalculator: React.FC = () => {
  const [userStats, setUserStats] = useState<UserStats>({
    age: 23,
    weight: 130,
    height: 188,
    gender: 'male',
  });

  const { bmr, tdee, deficit, intake, macros } = useMemo(() => {
    const bmrVal = calculateBMR(userStats.weight, userStats.height, userStats.age, userStats.gender);
    const tdeeVal = calculateTDEE(bmrVal, ACTIVITY_LEVEL);
    const deficitVal = calculateCalorieDeficit(WEIGHT_LOSS_GOAL_KG, TIMEFRAME_WEEKS);
    const intakeVal = Math.max(1200, Math.round(tdeeVal - deficitVal));
    const macrosVal = calculateMacronutrients(intakeVal);
    return { bmr: bmrVal, tdee: tdeeVal, deficit: deficitVal, intake: intakeVal, macros: macrosVal };
  }, [userStats]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setUserStats((prev) => ({
      ...prev,
      [name]: name === 'gender' ? (value as Gender) : parseInt(value, 10) || 0,
    }));
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Calorie Calculator</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
          <input
            type="number"
            name="age"
            value={userStats.age}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Weight (kg)</label>
          <input
            type="number"
            name="weight"
            value={userStats.weight}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Height (cm)</label>
          <input
            type="number"
            name="height"
            value={userStats.height}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
          <select
            name="gender"
            value={userStats.gender}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>
      </div>

      <div className="bg-blue-50 p-4 rounded-lg mb-6">
        <h3 className="font-bold text-lg mb-2">Your Results</h3>
        <div className="space-y-1">
          <p>BMR: <span className="font-semibold">{Math.round(bmr)} kcal/day</span></p>
          <p>TDEE (moderate activity): <span className="font-semibold">{Math.round(tdee)} kcal/day</span></p>
          <p>Required deficit: <span className="font-semibold">{deficit} kcal/day</span></p>
          <p>Suggested intake: <span className="font-semibold">{intake} kcal/day</span></p>
        </div>
      </div>

      <div className="bg-gray-50 p-4 rounded-lg mb-6">
        <h3 className="font-bold text-lg mb-2">Macronutrients (30/50/20)</h3>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div>
            <div className="text-2xl font-bold text-blue-600">{macros.protein}g</div>
            <div className="text-sm text-gray-600">Protein</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-600">{macros.carbs}g</div>
            <div className="text-sm text-gray-600">Carbs</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-yellow-600">{macros.fat}g</div>
            <div className="text-sm text-gray-600">Fat</div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-bold text-lg mb-2">Weight Loss Plan</h3>
        <p className="mb-2">
          {WEIGHT_LOSS_GOAL_KG}kg in {TIMEFRAME_WEEKS} weeks ({(WEIGHT_LOSS_GOAL_KG / TIMEFRAME_WEEKS).toFixed(2)} kg/week)
        </p>
        <p className="text-sm text-gray-600 italic">
          Aggressive deficits below 1200 kcal/day are not recommended — consult a professional.
        </p>
      </div>
    </div>
  );
};

export default CalorieCalculator;
