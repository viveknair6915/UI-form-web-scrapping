import React from 'react';

interface ProgressTrackerProps {
  currentStep: number;
  totalSteps: number;
}

const ProgressTracker: React.FC<ProgressTrackerProps> = ({ currentStep, totalSteps }) => {
  return (
    <div className="w-full flex items-center justify-center my-4">
      {[...Array(totalSteps)].map((_, idx) => (
        <div key={idx} className={`flex-1 h-2 mx-1 rounded-full ${idx < currentStep ? 'bg-blue-600' : 'bg-gray-300'}`}></div>
      ))}
    </div>
  );
};

export default ProgressTracker;
