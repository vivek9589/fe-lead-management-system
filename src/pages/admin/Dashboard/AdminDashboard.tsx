import React, { useState, useEffect } from 'react';
import { Loader2, AlertCircle } from 'lucide-react';
import { StatsCard } from '../../../components/dashboard/StatsCard';
import { LeadsOverviewHeader } from '../../../components/dashboard/LeadsOverviewHeader/LeadsOverviewHeader';
import { dashboardService, type DashboardData, type DashboardFilters } from '../../../services/dashboardService';
import type { RootState } from '../../../app/store';
import { useSelector } from 'react-redux';
import { StackedBarChart, transformDataForStackedChart } from '../../../components/dashboard/StackedBarChart/StackedBarChart';
import { CombinedDonutChart } from '../../../components/dashboard/CombinedDonutChart';
import { mapLeadsToSourceConversionData } from '../../../utils/utils';

type FilterType = 'all' | 'generated' | 'converted';

export const AdminDashboard: React.FC = () => {
  const [createdDate, setCreatedDate] = useState('All');
  const [opportunityOwner, setOpportunityOwner] = useState<number | 'All'>('All');
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  
  const { user } = useSelector((state: RootState) => state.auth);
  const userRole = user?.role;

  const fetchDashboardData = async (filters?: DashboardFilters) => {
    setIsLoading(true);
    setError('');

    try {
      const data = await dashboardService.getDashboardMetrics(filters);
      setDashboardData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load dashboard data');
      console.error('Dashboard fetch error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const leadsBySource = dashboardData?.leadsBySource;
  const convertedLeadsBySource = dashboardData?.convertedLeadsBySource;

  const sourceConversionData = mapLeadsToSourceConversionData(
    leadsBySource,
    convertedLeadsBySource
  );

  useEffect(() => {
    const filters: DashboardFilters = {};

    if (createdDate !== 'All') {
      filters.range = createdDate;
    }

    if (opportunityOwner !== 'All') {
      filters.ownerId = opportunityOwner;
    }

    fetchDashboardData(filters);
  }, [createdDate, opportunityOwner, userRole]);

  const handleStatsCardClick = (filterType: FilterType) => {
    setActiveFilter(prev => prev === filterType ? 'all' : filterType);
  };

  const getFilteredChartData = () => {
    if (!dashboardData) return [];

    const transformedData = transformDataForStackedChart(
      dashboardData.leadsByOwner,
      dashboardData.convertedLeadsByOwner
    );

    if (activeFilter === 'all') {
      return transformedData;
    }

    if (activeFilter === 'generated') {
      return transformedData.map(item => ({
        ...item,
        convertedLeads: 0,
        remainingLeads: item.remainingLeads + item.convertedLeads
      }));
    }

    if (activeFilter === 'converted') {
    
      return transformedData.map(item => ({
        ...item,
        remainingLeads: 0
      }));
    }

    return transformedData;
  };

  const getFilteredDonutData = () => {
    if (activeFilter === 'all') {
      return sourceConversionData;
    }

    if (activeFilter === 'generated') {
      return sourceConversionData;
    }

    if (activeFilter === 'converted') {
      return sourceConversionData.filter(item => item.converted > 0);
    }

    return sourceConversionData;
  };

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

  return (
    <div className="p-2 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <LeadsOverviewHeader
          createdDate={createdDate}
          opportunityOwner={opportunityOwner}
          onCreatedDateChange={setCreatedDate}
          onOwnerChange={setOpportunityOwner}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6">
        <div 
            onClick={() => handleStatsCardClick('generated')}
            className={`cursor-pointer transition-all ${
              activeFilter === 'generated' ? 'scale-105 shadow-xl' : ''
            }`}
          >
            <StatsCard
              title={`Lead${dashboardData.leadStats.totalLeads === 1 ? '' : 's'} Generated`}
              value={dashboardData.leadStats.totalLeads}
              variant="success"
            />
          </div>
          
          <div 
            onClick={() => handleStatsCardClick('converted')}
            className={`cursor-pointer transition-all ${
              activeFilter === 'converted' ? 'scale-105 shadow-xl' : ''
            }`}
          >
            <StatsCard
              title={`Lead${dashboardData.leadStats.convertedLeads === 1 ? '' : 's'} Converted`}
              value={dashboardData.leadStats.convertedLeads}
              variant="default"
            />
          </div>
          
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

        <div className="flex flex-col gap-4">
          <div className="min-h-[400px]">
            <StackedBarChart
              title={
                activeFilter === 'all' 
                  ? "Lead Distribution & Conversion by Owner"
                  : activeFilter === 'generated'
                  ? "Total Leads Generated by Owner"
                  : "Converted Leads by Owner"
              }
              data={getFilteredChartData()}
            />
          </div>

          <div className="min-h-[400px]">
            <CombinedDonutChart
              title={
                activeFilter === 'all'
                  ? "Lead Distribution & Conversion by Source"
                  : activeFilter === 'generated'
                  ? "Total Leads Generated by Source"
                  : "Converted Leads by Source"
              }
              data={getFilteredDonutData()}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
