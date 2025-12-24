import { useState } from 'react';
import { LeadCard } from './LeadCard';
import { cn } from '../../utils/utils';
import { Plus } from 'lucide-react';
import { Button } from '../../components/ui/button';
import type { Lead, LeadStatus } from '../../types/lead';

interface PipelineColumnProps {
  status: LeadStatus;
  leads: Lead[];
  onLeadClick: (lead: Lead) => void;
  onAddLead?: () => void;
  onDragStart?: (e: React.DragEvent, lead: Lead) => void;
  onDrop?: (status: LeadStatus) => void;
}

const statusConfig: Record<LeadStatus, { label: string; color: string; bgColor: string }> = {
  new: { 
    label: 'New', 
    color: 'bg-stage-new', 
    bgColor: 'bg-stage-new/5 border-stage-new/20' 
  },
  qualified: { 
    label: 'Qualified', 
    color: 'bg-stage-qualified', 
    bgColor: 'bg-stage-qualified/5 border-stage-qualified/20' 
  },
  proposition: { 
    label: 'Proposition', 
    color: 'bg-stage-proposition', 
    bgColor: 'bg-stage-proposition/5 border-stage-proposition/20' 
  },
  won: { 
    label: 'Won', 
    color: 'bg-stage-won', 
    bgColor: 'bg-stage-won/5 border-stage-won/20' 
  },
};

export const PipelineColumn = ({ status, leads, onLeadClick, onAddLead, onDragStart, onDrop }: PipelineColumnProps) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const config = statusConfig[status];
  console.log("leads //////.", leads)
  const totalValue = leads.reduce((sum, lead) => sum + lead.value, 0);

  const formatCurrency = (value: number) => {
    if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
    if (value >= 1000) return `$${(value / 1000).toFixed(0)}k`;
    return `$${value}`;
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    onDrop?.(status);
  };

  return (
    <div
      className={cn(
        "flex flex-col rounded-xl border min-w-[300px] w-[300px] transition-all duration-200",
        config.bgColor,
        isDragOver && "ring-2 ring-primary ring-offset-2 ring-offset-background scale-[1.02]"
      )}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Column Header */}
      <div className="p-4 border-b border-inherit">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className={cn("w-3 h-3 rounded-full", config.color)} />
            <h3 className="font-semibold text-foreground">{config.label}</h3>
          </div>
          <span className="text-sm bg-background text-foreground px-2 py-0.5 rounded-full font-medium shadow-sm">
            {leads.length}
          </span>
        </div>
        <p className="text-sm text-muted-foreground font-medium">
          {formatCurrency(totalValue)}
        </p>
      </div>

      {/* Cards Container */}
      <div className="flex-1 p-3 space-y-3 overflow-y-auto max-h-[calc(100vh-320px)]">
        {leads.map((lead, index) => (
          <div 
            key={lead.id} 
            className="animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <LeadCard
              lead={lead}
              onClick={() => onLeadClick(lead)}
              onDragStart={onDragStart}
            />
          </div>
        ))}
        
        {leads.length === 0 && (
          <div className={cn(
            "text-center py-8 text-muted-foreground border-2 border-dashed rounded-lg",
            isDragOver ? "border-primary bg-primary/5" : "border-transparent"
          )}>
            <p className="text-sm">{isDragOver ? "Drop here" : "No leads in this stage"}</p>
          </div>
        )}
      </div>


    </div>
  );
};