import React, { useState, useEffect } from 'react';

interface UserStats {
  age: number;
  weight: number; // in kg
  height: number; // in cm
}

const CalorieCalculator: React.FC = () => {
  const [userStats, setUserStats] = useState<UserStats>({
    age: 23,
    weight: 130,
    height: 188
  });
  
  const [bmr, setBmr] = useState<number>(0);
  const [tdee, setTdee] = useState<number>(0);
  const [weightLossPlan, setWeightLossPlan] = useState<number>(0);

  useEffect(() => {
    // Calculate BMR using Mifflin-St Jeor Equation
    const calculatedBmr = 10 * userStats.weight + 6.25 * userStats.height - 5 * userStats.age + 5;
    setBmr(calculatedBmr);
    
    // Calculate TDEE (Total Daily Energy Expenditure) assuming moderate activity
    const calculatedTdee = calculatedBmr * 1.55;
    setTdee(calculatedTdee);
    
    // Calculate weight loss plan: 30kg in 12 weeks = 2.5kg/week
    setWeightLossPlan(2500); // 2500 calories deficit per day for 2.5kg/week weight loss
  }, [userStats]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUserStats({
      ...userStats,
      [name]: parseInt(value) || 0
    });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Calorie Calculator</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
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
      </div>

      <div className="bg-blue-50 p-4 rounded-lg mb-6">
        <h3 className="font-bold text-lg mb-2">Your Results</h3>
        <div className="space-y-2">
          <p>BMR (Basal Metabolic Rate): <span className="font-semibold">{Math.round(bmr)} kcal/day</span></p>
          <p>TDEE (Total Daily Energy Expenditure): <span className="font-semibold">{Math.round(tdee)} kcal/day</span></p>
          <p>Calorie Deficit for Weight Loss: <span className="font-semibold">{weightLossPlan} kcal/day</span></p>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="font-bold text-lg mb-2">Weight Loss Plan</h3>
        <p className="mb-2">30kg weight loss in 12 weeks (2.5kg/week)</p>
        <p className="mb-2">This plan includes:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Caloric deficit of {weightLossPlan} kcal/day</li>
          <li>Regular exercise routines</li>
          <li>Nutrition guidance</li>
        </ul>
      </div>
    </div>
  );
};

export default CalorieCalculator;