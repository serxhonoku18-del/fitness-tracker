/**
 * Calculate Basal Metabolic Rate (BMR) using Mifflin-St Jeor Equation
 * @param weight - Weight in kilograms
 * @param height - Height in centimeters
 * @param age - Age in years
 * @param gender - Gender ('male' or 'female')
 * @returns BMR in kcal/day
 */
export const calculateBMR = (weight: number, height: number, age: number, gender: 'male' | 'female'): number => {
  if (gender === 'male') {
    return 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    return 10 * weight + 6.25 * height - 5 * age - 161;
  }
};

/**
 * Calculate Total Daily Energy Expenditure (TDEE)
 * @param bmr - Basal Metabolic Rate
 * @param activityLevel - Activity level multiplier (1.2-1.9)
 * @returns TDEE in kcal/day
 */
export const calculateTDEE = (bmr: number, activityLevel: number): number => {
  return bmr * activityLevel;
};

/**
 * Calculate calorie deficit needed for weight loss
 * @param weightLossGoal - Weight loss goal in kg
 * @param timeFrame - Time frame in weeks
 * @returns Calorie deficit needed per day
 */
export const calculateCalorieDeficit = (weightLossGoal: number, timeFrame: number): number => {
  const caloriesPerKg = 7700; // Approximate calories per kg of body weight
  const days = timeFrame * 7;
  return Math.round((weightLossGoal * caloriesPerKg) / days);
};

/**
 * Calculate macronutrient distribution
 * @param calories - Daily calorie intake
 * @param proteinPercentage - Percentage of calories from protein
 * @param carbsPercentage - Percentage of calories from carbohydrates
 * @param fatPercentage - Percentage of calories from fat
 * @returns Macronutrient distribution in grams
 */
export const calculateMacronutrients = (
  calories: number, 
  proteinPercentage: number = 30, 
  carbsPercentage: number = 50, 
  fatPercentage: number = 20
): { protein: number; carbs: number; fat: number } => {
  const proteinCal = (calories * proteinPercentage) / 100;
  const carbsCal = (calories * carbsPercentage) / 100;
  const fatCal = (calories * fatPercentage) / 100;
  
  const protein = Math.round(proteinCal / 4); // 1g protein = 4 kcal
  const carbs = Math.round(carbsCal / 4); // 1g carbs = 4 kcal
  const fat = Math.round(fatCal / 9); // 1g fat = 9 kcal
  
  return { protein, carbs, fat };
};

/**
 * Calculate 1RM (One Rep Max)
 * @param weight - Weight lifted
 * @param reps - Number of reps performed
 * @returns Estimated 1RM
 */
export const calculate1RM = (weight: number, reps: number): number => {
  if (reps === 1) return weight;
  const epley = weight * (1 + reps / 30);
  return Math.round(epley);
};