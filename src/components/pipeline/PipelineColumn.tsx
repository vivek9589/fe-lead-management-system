import { useState } from 'react';
import { LeadCard } from './LeadCard';
import { cn } from '../../utils/utils';
import type { Lead, LeadStatus } from '../../types/lead';

interface PipelineColumnProps {
  status: LeadStatus;
  leads: Lead[];
  onLeadClick: (lead: Lead) => void;
  onAddLead?: () => void;
  onDragStart?: (e: React.DragEvent, lead: Lead) => void;
  onDrop?: (status: LeadStatus) => void;
  onTouchStart?: (e: React.TouchEvent, lead: Lead, element: HTMLElement) => void;
  onTouchMove?: (e: React.TouchEvent) => void;
  onTouchEnd?: (e: React.TouchEvent) => void;
}

const statusConfig: Record<LeadStatus, { label: string; color: string; bgColor: string; totalNoLeadsBg: string }> = {
  new: { 
    label: 'New', 
    color: 'bg-stage-new', 
    bgColor: 'bg-stage-new/5 border-stage-new/20',
    totalNoLeadsBg: 'bg-stage-new/30'
  },
  qualified: { 
    label: 'Qualified', 
    color: 'bg-stage-qualified', 
    bgColor: 'bg-stage-qualified/5 border-stage-qualified/20',
    totalNoLeadsBg: 'bg-stage-qualified/30'
  },
  proposition: { 
    label: 'Proposition', 
    color: 'bg-stage-proposition', 
    bgColor: 'bg-stage-proposition/5 border-stage-proposition/20',
    totalNoLeadsBg: 'bg-stage-proposition/30'
  },
  won: { 
    label: 'Won', 
    color: 'bg-stage-won', 
    bgColor: 'bg-stage-won/5 border-stage-won/20',
    totalNoLeadsBg: 'bg-stage-won/30'
  },
  rejected: { 
    label: 'Rejected', 
    color: 'bg-destructive', 
    bgColor: 'bg-destructive/5 border-destructive/20',
    totalNoLeadsBg: 'bg-destructive/30'
  },
};

export const PipelineColumn = ({
  status,
  leads,
  onLeadClick,
  onAddLead,
  onDragStart,
  onDrop,
  onTouchStart,
  onTouchMove,
  onTouchEnd,
}: PipelineColumnProps) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const config = statusConfig[status];
  const totalValue = leads.reduce((sum, lead) => sum + lead.value, 0);


   const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div
      data-status-column={status}
      className={cn(
        // 🔒 Fixed width & height across devices
        "flex flex-col rounded-xl border transition-all duration-200",
        "min-w-[280px] w-[280px] sm:min-w-[300px] sm:w-[300px]",
        "max-h-[calc(100vh-220px)]",
        config.bgColor,
        isDragOver &&
          "ring-2 ring-primary ring-offset-2 ring-offset-background scale-[1.02]"
      )}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragOver(true);
      }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragOver(false);
        onDrop?.(status);
      }}
    >
      {/* Header */}
      <div className="px-4 py-3 border-b border-inherit shrink-0">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <div className={cn("w-3 h-3 rounded-full", config.color)} />
            <h3 className="font-semibold text-foreground">{config.label}</h3>
          </div>
          <span className={cn("text-xs bg-background px-2 py-0.5 rounded-full font-medium", config.totalNoLeadsBg)}>
            {`Total : ${leads.length}`}
          </span>
        </div>
        {/* <p className="text-sm text-muted-foreground font-medium">
          {formatCurrency(totalValue)}
        </p> */}
      </div>

      {/* Cards */}
      <div
        className="
          flex-1
          overflow-y-auto
          px-3 py-3
          space-y-3
          scrollbar-thin
          scrollbar-thumb-muted
          scrollbar-track-transparent
        "
      >
        {leads.map((lead) => (
          <LeadCard
            key={lead.id}
            lead={lead}
            onClick={() => onLeadClick(lead)}
            onDragStart={onDragStart}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          />
        ))}

        {leads.length === 0 && (
          <div className="text-center py-6 text-sm text-muted-foreground border border-dashed rounded-lg">
            No leads
          </div>
        )}
      </div>
    </div>
  );
};
