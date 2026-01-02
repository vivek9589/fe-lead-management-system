import React from 'react';
import { StatsCard } from '../../../components/dashboard/StatsCard';
import { BarChart } from '../../../components/dashboard/BarChart';
import { DonutChart } from '../../../components/dashboard/DonutChart';
import {
  LEAD_STATS,
  LEADS_BY_OWNER,
  LEADS_BY_SOURCE,
  CONVERTED_LEADS_BY_OWNER,
  CONVERTED_LEADS_BY_SOURCE,
} from '../../../constants/dashboardData';
import { Cloud } from 'lucide-react';
import { SetupProgress } from '../../../components/dashboard/SetupProgress/SetupProgress';
import { SetupStepCard } from '../../../components/dashboard/SetupStepCard';

export const SalesDashboard: React.FC = () => {
  return (
    <div className="p-2 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex items-center gap-3 ">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
              <Cloud className="text-white" size={24} />
            </div>
            <h1 className="text-xl font-bold text-gray-900">
              Leads Overview
            </h1>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-6">
          <StatsCard title="Leads Generated" value={LEAD_STATS.totalLeads} variant="default" />
          <StatsCard
            title="Leads Converted"
            value={LEAD_STATS.convertedLeads}
            variant="success"
          />
          <StatsCard
            title="Conversion Performance"
            value={`${LEAD_STATS.conversionRate}%`}
            variant="info"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <div className="min-h-[400px]">
            <SetupProgress
              title="Top sales reps against target"
              centerText="36%"
              centerSubtext="Forecast this month - weighted"
              showNeedle={true}
              needleValue={36}
              data={[
                { source: "Low", count: 30, color: "#E5E7EB" },
                { source: "Medium", count: 20, color: "#BFDBFE" },
                { source: "High", count: 15, color: "#10B981" }
              ]}
            />
          </div>
          

          <div className="min-h-[400px]">
            <DonutChart
              title="Lead Distribution by Source"
              data={LEADS_BY_SOURCE}
              centerText={`${LEAD_STATS.totalLeads} # of`}
              centerSubtext="leads"
            />
          </div>
          <div className="min-h-[400px]">
            <SetupStepCard
              title="Forecast this quarter"
              data={[
                { label: "Jan 2024", actual: 800000, forecast: 0 },
                { label: "Feb 2024", actual: 250000, forecast: 800000 },
                { label: "Mar 2024", actual: 800000, forecast: 0 },
                
              ]}
            />
          </div>
          
          <div className="min-h-[400px]">
            <DonutChart
              title="Converted Lead Distribution by Source"
              data={CONVERTED_LEADS_BY_SOURCE}
              centerText={`${LEAD_STATS.convertedLeads} # of`}
              centerSubtext="converted leads"
            />
          </div>
          
        </div>
      </div>
    </div>
  );
};