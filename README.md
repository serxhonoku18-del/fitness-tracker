# Fitness Tracker Application

A React + TypeScript application for tracking calorie intake, workout routines, and weight loss progress with a 30kg loss plan in 12 weeks.

## Features

- **Calorie Calculator**: BMR and TDEE calculations based on your stats (23, 130kg, 188cm)
- **Workout Routines**: Dumbbell workout routines with 2 dumbbells
- **Progress Tracker**: Charts and statistics for weight loss progress
- **Mobile-responsive Design**: Adapts to all screen sizes
- **PWA Support**: Progressive Web App capabilities

## Project Structure

```
src/
├── components/
│   ├── CalorieCalculator.tsx
│   ├── WorkoutRoutines.tsx
│   └── ProgressTracker.tsx
├── utils/
│   └── calculations.ts
├── data/
│   └── workouts.json
└── App.tsx
```

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start development server:
   ```bash
   npm start
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Technology Stack

- React 19
- TypeScript
- Tailwind CSS
- React Chartkick + Chart.js
- PWA compatible

## Deployment

To deploy to Vercel:
1. Push to GitHub
2. Connect your GitHub repository to Vercel
3. Configure build settings (build command: `npm run build`, output directory: `build`)

## License

This project is open source and available under the MIT License.