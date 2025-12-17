import React from 'react';
import { Check } from 'lucide-react';
import type { SetupStep } from '../../../types';
import { Button } from '../../common/Button';

interface SetupStepCardProps {
  step: SetupStep;
  onAddRecord?: () => void;
  onViewRecords?: () => void;
}

export const SetupStepCard: React.FC<SetupStepCardProps> = ({ 
  step,
  onAddRecord,
  onViewRecords
}) => {
  return (
    <div
      className={`bg-white rounded-xl shadow-sm border-2 transition-all hover:shadow-md ${
        step.completed ? 'border-green-500' : 'border-gray-200'
      }`}
    >
      <div className="p-6 flex items-center gap-6">
        {/* Step Number */}
        <div className="flex-shrink-0">
          <div className={`w-24 h-24 rounded-xl flex flex-col items-center justify-center ${
            step.completed 
              ? 'bg-gradient-to-br from-green-500 to-emerald-600' 
              : 'bg-gradient-to-br from-indigo-600 to-blue-600'
          }`}>
            <div className="text-white text-2xl font-bold">Step {step.step}</div>
            <div className="text-white text-xs font-medium mt-1">
              {step.mandatory ? 'Mandatory' : 'Not Mandatory'}
            </div>
          </div>
        </div>

        {/* Step Content */}
        <div className="flex-1">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="text-xl font-semibold text-indigo-600 mb-1">{step.title}</h3>
              <p className="text-sm text-gray-500">{step.subtitle}</p>
            </div>
            {step.completed && (
              <div className="flex-shrink-0 ml-4">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <Check size={28} className="text-white" strokeWidth={3} />
                </div>
              </div>
            )}
          </div>
          <p className="text-gray-600 mb-4">{step.description}</p>
          
          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            {!step.completed ? (
              <Button onClick={onAddRecord}>Add Record</Button>
            ) : (
              <Button variant="secondary" onClick={onViewRecords}>View Records</Button>
            )}
            <Button variant="ghost">Learn More</Button>
          </div>
        </div>
      </div>
    </div>
  );
};