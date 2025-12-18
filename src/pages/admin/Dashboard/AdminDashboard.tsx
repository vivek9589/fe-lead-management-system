import React, { useState } from 'react';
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
import { LeadsOverviewHeader } from '../../../components/dashboard/LeadsOverviewHeader/LeadsOverviewHeader';

export const AdminDashboard: React.FC = () => {
  const [createdDate, setCreatedDate] = useState('All');
  const [opportunityOwner, setOpportunityOwner] = useState('All');

  return (
    <div className="p-2 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        
      <LeadsOverviewHeader
          createdDate={createdDate}
          opportunityOwner={opportunityOwner}
          onCreatedDateChange={setCreatedDate}
          onOwnerChange={setOpportunityOwner}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-6">
          <StatsCard title="# Of Leads" value={LEAD_STATS.totalLeads} variant="default" />
          <StatsCard
            title="#Of Converted Leads"
            value={LEAD_STATS.convertedLeads}
            variant="success"
          />
          <StatsCard
            title="% Of Leads Converted"
            value={`${LEAD_STATS.conversionRate}%`}
            variant="info"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
       
          <div className="min-h-[400px]">
            <BarChart title="# Of Leads by Lead Owner" data={LEADS_BY_OWNER} />
          </div>

          <div className="min-h-[400px]">
            <DonutChart
              title="# Of Leads by Lead Source"
              data={LEADS_BY_SOURCE}
              centerText={`${LEAD_STATS.totalLeads} # of`}
              centerSubtext="leads"
            />
          </div>

          <div className="min-h-[400px]">
            <BarChart
              title="# Of Converted Leads by Lead Owner"
              data={CONVERTED_LEADS_BY_OWNER}
            />
          </div>

          <div className="min-h-[400px]">
            <DonutChart
              title="# Of Converted Leads by Lead Source"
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