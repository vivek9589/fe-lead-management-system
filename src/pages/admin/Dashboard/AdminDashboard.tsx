import React from 'react';
import { SetupProgress } from '../../../components/dashboard/SetupProgress';
import { SetupStepCard } from '../../../components/dashboard/SetupStepCard';
import { SETUP_STEPS } from '../../../constants/setupSteps';
import { COLORS } from '../../../constants/color';

export const AdminDashboard: React.FC = () => {
  const completedSteps = SETUP_STEPS.filter(step => step.completed).length;

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Complete Your Setup</h1>
          <p className={`${COLORS.secondary.text}`}>Follow these steps to get your Lead Management System up and running</p>
        </div>

        <SetupProgress 
          completedSteps={completedSteps} 
          totalSteps={SETUP_STEPS.length} 
        />

        
        <div className="space-y-4">
          {SETUP_STEPS.map((step) => (
            <SetupStepCard
              key={step.step}
              step={step}
              onAddRecord={() => console.log(`Add record for step ${step.step}`)}
              onViewRecords={() => console.log(`View records for step ${step.step}`)}
            />
          ))}
        </div>


      </div>
    </div>
  );
};
