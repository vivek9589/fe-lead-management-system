export interface LeadStats {
    totalLeads: number;
    convertedLeads: number;
    conversionRate: number;
  }
  
  export interface LeadByOwner {
    owner: string;
    count: number;
  }
  
  export interface LeadBySource {
    source: string;
    count: number;
    color: string;
  }
  
  export interface ConvertedLeadByOwner {
    owner: string;
    count: number;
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
  