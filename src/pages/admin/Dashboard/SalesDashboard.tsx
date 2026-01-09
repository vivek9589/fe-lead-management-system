import React, { useState, useEffect } from 'react';
import { Loader2, AlertCircle, Cloud } from 'lucide-react';
import { StatsCard } from '../../../components/dashboard/StatsCard';
import { dashboardService, type DashboardData } from '../../../services/dashboardService';
import type { RootState } from '../../../app/store';
import { useSelector } from 'react-redux';
import { SetupStepCard } from '../../../components/dashboard/SetupStepCard';
import { SetupProgress } from '../../../components/dashboard/SetupProgress';
import { CombinedDonutChart } from '../../../components/dashboard/CombinedDonutChart';
import { mapLeadsToSourceConversionData } from '../../../utils/utils';

export const SalesDashboard: React.FC = () => {
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useSelector((state: RootState) => state.auth);
  const userRole = user?.role;
  const userId = user?.id;

  const fetchDashboardData = async () => {
    setIsLoading(true);
    setError('');

    try {
      let data;

      if (userRole === 'SALES_USER' && userId) {
        
        data = await dashboardService.getSalesUser(userId.toString());
      } else {
        data = await dashboardService.getDashboardMetrics();
      }

      setDashboardData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load dashboard data');
      console.error('Dashboard fetch error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [userRole, userId]);



  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading dashboard data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="bg-white p-8 rounded-lg border border-red-200 max-w-md">
          <div className="flex items-center gap-3 mb-4">
            <AlertCircle className="w-6 h-6 text-red-600" />
            <h2 className="text-lg font-semibold text-red-900">Error Loading Dashboard</h2>
          </div>
          <p className="text-gray-700 mb-4">{error}</p>
          <button
            onClick={() => fetchDashboardData()}
            className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!dashboardData) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <p className="text-gray-600">No dashboard data available</p>
      </div>
    );
  }

  const leadsBySource = dashboardData?.leadsBySource;
  const convertedLeadsBySource = dashboardData?.convertedLeadsBySource;

  const sourceConversionData = mapLeadsToSourceConversionData(
    leadsBySource,
    convertedLeadsBySource
  );

  const { monthlyAttainment } = dashboardData;

  const achievedPercent = Math.min(
    (monthlyAttainment.achievedValue / monthlyAttainment.targetValue) * 100,
    100
  );

  const setupProgressData = [
    { source: 'Achieved', count: achievedPercent, color: '#10B981' },
    { source: 'Remaining', count: 100 - achievedPercent, color: '#FAAF48' }
  ];

  const quarterlyForecastData = dashboardData.quarterlyTrend?.map((item: { monthName: string; closedRevenue: number; targetValue: number }) => ({
    label: item.monthName,
    closedRevenue: item.closedRevenue,  
    targetValue: item.targetValue 
  })) || [];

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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6">
          <StatsCard
            title={`Lead${dashboardData.leadStats.totalLeads === 1 ? '' : 's'} Generated`}
            value={dashboardData.leadStats.totalLeads}
            variant="default"
          />
          <StatsCard
            title={`Lead${dashboardData.leadStats.convertedLeads === 1 ? '' : 's'} Converted`}
            value={dashboardData.leadStats.convertedLeads}
            variant="success"
          />
          <StatsCard
            title="Conversion Performance"
            value={`${dashboardData.leadStats.conversionRate}%`}
            variant="info"
          />
          <StatsCard
            title="Pipeline Value"
            value={`$${dashboardData.leadStats.totalPipelineValue.toLocaleString()}`}
            variant="teal"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          <div className="min-h-[400px]">
            <SetupProgress
              title="Monthly Sales Target"
              data={setupProgressData}
              centerText={`${monthlyAttainment.attainmentPercentage.toFixed(1)}%`}
              centerSubtext="Target Attainment"
              needleValue={achievedPercent}
              targetValue={monthlyAttainment.targetValue}
            />

          </div>


          {/* <div className="min-h-[400px]">
            <DonutChart
              title="Lead Distribution by Source"
              data={dashboardData.leadsBySource}
              centerText={`${dashboardData.leadStats.totalLeads}`}
              centerSubtext={dashboardData.leadStats.totalLeads === 1 ? "lead" : "leads"}
            />
          </div> */}




          {/* <div className="min-h-[400px]">
            <DonutChart
              title="Converted Lead Distribution by Source"
              data={dashboardData.convertedLeadsBySource}
              centerText={`${dashboardData.leadStats.convertedLeads}`}
              centerSubtext={dashboardData.leadStats.convertedLeads === 1 ? "converted lead" : "converted leads"}
            />
          </div> */}
          <div className="min-h-[400px]">
          <SetupStepCard
              title="Forecast this quarter"
              data={quarterlyForecastData}
            />
          </div>

        </div>
        <div className="mt-6">
            <CombinedDonutChart
              title="Lead Distribution & Conversion by Source"
              data={sourceConversionData}
            />
          </div>
      </div>
    </div>
  );
};


