import React from 'react';
import { HelpCircle } from 'lucide-react';
import { SetupProgress } from '../../../components/dashboard/SetupProgress';
import { SetupStepCard } from '../../../components/dashboard/SetupStepCard';
import { SETUP_STEPS } from '../../../constants/setupSteps';

export const Dashboard: React.FC = () => {
  const completedSteps = SETUP_STEPS.filter(step => step.completed).length;

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Complete Your Setup</h1>
          <p className="text-gray-600">Follow these steps to get your Lead Management System up and running</p>
        </div>

        {/* Progress Overview */}
        <SetupProgress 
          completedSteps={completedSteps} 
          totalSteps={SETUP_STEPS.length} 
        />

        {/* Setup Steps */}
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

        {/* Help Section */}
        <div className="mt-8 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <HelpCircle size={24} />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-1">Need Help Getting Started?</h3>
              <p className="text-white/90">Check out our documentation or contact support for assistance</p>
            </div>
            <button className="px-6 py-3 bg-white text-indigo-600 rounded-lg font-medium hover:bg-gray-100 transition-colors">
              Get Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
