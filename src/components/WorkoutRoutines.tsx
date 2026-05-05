import React, { useState } from 'react';
import { workoutRoutines } from '../data/workouts.json';

interface Workout {
  id: number;
  name: string;
  description: string;
  sets: number;
  reps: string;
  equipment: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

const WorkoutRoutines: React.FC = () => {
  const [selectedRoutine, setSelectedRoutine] = useState<Workout | null>(null);

  const handleSelectRoutine = (routine: Workout) => {
    setSelectedRoutine(routine);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Dumbbell Workout Routines</h2>
      
      <div className="mb-6">
        <p className="mb-4">With only 2 dumbbells, you can perform compound and isolation exercises for all major muscle groups. Select a routine to view details:</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {workoutRoutines.map((routine) => (
          <div 
            key={routine.id}
            className={`border rounded-lg p-4 cursor-pointer transition-all ${
              selectedRoutine?.id === routine.id 
                ? 'border-blue-500 bg-blue-50' 
                : 'border-gray-200 hover:border-blue-300'
            }`}
            onClick={() => handleSelectRoutine(routine)}
          >
            <h3 className="font-bold text-lg mb-2">{routine.name}</h3>
            <p className="text-sm text-gray-600">{routine.description}</p>
            <div className="mt-2 flex justify-between items-center">
              <span className={`inline-block px-2 py-1 text-xs rounded ${
                routine.difficulty === 'beginner' 
                  ? 'bg-green-100 text-green-800' 
                  : routine.difficulty === 'intermediate' 
                    ? 'bg-yellow-100 text-yellow-800' 
                    : 'bg-red-100 text-red-800'
              }`}>
                {routine.difficulty}
              </span>
              <span className="text-sm text-gray-500">{routine.sets} sets</span>
            </div>
          </div>
        ))}
      </div>

      {selectedRoutine && (
        <div className="border-t pt-4">
          <h3 className="font-bold text-xl mb-2">{selectedRoutine.name}</h3>
          <p className="mb-3">{selectedRoutine.description}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <h4 className="font-semibold mb-2">Equipment</h4>
              <div className="flex flex-wrap gap-2">
                {selectedRoutine.equipment.map((item, index) => (
                  <span key={index} className="bg-gray-100 px-3 py-1 rounded-full text-sm">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2">Sets and Reps</h4>
              <p>{selectedRoutine.sets} sets of {selectedRoutine.reps}</p>
            </div>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <h4 className="font-semibold mb-2">Muscle Groups Targeted</h4>
            <p>Focus: {selectedRoutine.description.substring(0, 30)}...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default WorkoutRoutines;