import React from 'react';
import { Cloud } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';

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
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
          <Cloud className="text-white" size={24} />
        </div>
        <h1 className="text-xl font-bold text-gray-900">
          Leads Overview Dashboard
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Created Date
          </label>
          <Select value={createdDate} onValueChange={onCreatedDateChange}>
            <SelectTrigger className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
              <SelectValue placeholder="Select Date Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All</SelectItem>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="this_week">This Week</SelectItem>
              <SelectItem value="this_month">This Month</SelectItem>
              <SelectItem value="this_year">This Year</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Opportunity Owner
          </label>
          <Select value={opportunityOwner} onValueChange={onOwnerChange}>
            <SelectTrigger className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
              <SelectValue placeholder="Select Owner" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All</SelectItem>
              <SelectItem value="Alisha Khan">Alisha Khan</SelectItem>
              <SelectItem value="Tarun Upadhyay">Tarun Upadhyay</SelectItem>
              <SelectItem value="Ranjeet Kushwaah">Ranjeet Kushwaah</SelectItem> {/* remove in future */}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
};
