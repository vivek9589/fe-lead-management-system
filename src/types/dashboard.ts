export interface LeadStats {
    totalLeads: number;
    convertedLeads: number;
    conversionRate: number;
    totalPipelineValue: number;
  }
  
  export interface LeadByOwner {
    owner: string;
    count: number;
    color: string;
  }
  
  export interface SourceConversionData {
    source: string;
    total: number;
    converted: number;
  }
  export interface LeadBySource {
    source: string;
    count: number;
    color: string;
  }
  
  export interface BackendSourceItem {
    source: string;
    count: number;
    color: string;
  }
  export interface ConvertedLeadByOwner {
    owner: string;
    count: number;
    color: string;
  }
  
  export interface ConvertedLeadBySource {
    source: string;
    count: number;
    color: string;
  }

  export interface MonthlyAttainment {
    targetValue: number;
    achievedValue: number;
    attainmentPercentage: number;
    isOverAchieved: boolean;
  }
  
  export interface QuarterlyTrend {
    monthName: string;
    closedRevenue: number;
    pipelineValue: number;
    targetValue: number;
  }