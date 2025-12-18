import React from 'react';
import { Cloud } from 'lucide-react';

interface LeadsOverviewHeaderProps {
  createdDate: string;
  opportunityOwner: string;
  onCreatedDateChange: (value: string) => void;
  onOwnerChange: (value: string) => void;
}

export const LeadsOverviewHeader: React.FC<LeadsOverviewHeaderProps> = ({
  createdDate,
  opportunityOwner,
  onCreatedDateChange,
  onOwnerChange,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
          <Cloud className="text-white" size={24} />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">
          Leads Overview Dashboard
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Created Date
          </label>
          <select
            value={createdDate}
            onChange={(e) => onCreatedDateChange(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          >
            <option>All</option>
            <option>Today</option>
            <option>This Week</option>
            <option>This Month</option>
            <option>This Year</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Opportunity Owner
          </label>
          <select
            value={opportunityOwner}
            onChange={(e) => onOwnerChange(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          >
            <option>All</option>
            <option>Gabrielle</option>
            <option>Ori</option>
            <option>Dafna</option>
          </select>
        </div>
      </div>
    </div>
  );
};
