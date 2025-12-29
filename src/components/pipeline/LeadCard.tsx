
import { Building2, Mail, User, GripVertical } from 'lucide-react';

import { cn } from '../../utils/utils';
import type { Lead } from '../../types/lead';

interface LeadCardProps {
  lead: Lead;
  onClick?: () => void;
  onDragStart?: (e: React.DragEvent, lead: Lead) => void;
}

export const LeadCard = ({ lead, onClick, onDragStart }: LeadCardProps) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.effectAllowed = 'move';
    onDragStart?.(e, lead);
 };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onClick={onClick}
      className={cn(
        "bg-card border border-border rounded-xl p-4 cursor-grab active:cursor-grabbing",
        "hover:shadow-lg hover:border-primary/30 hover:-translate-y-1",
        "transition-all duration-200 group"
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <GripVertical className="w-4 h-4 text-muted-foreground/50 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-foreground truncate group-hover:text-primary transition-colors">
              {lead.opportunityName}
            </h4>
            <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
              <Building2 className="w-3 h-3" />
              {lead.company}
            </p>
          </div>
        </div>
        <div className="text-right flex-shrink-0">
          <span className="text-lg font-bold text-success">
            {formatCurrency(lead.value)}
          </span>
        </div>
      </div>

      <div className="space-y-2 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <User className="w-3.5 h-3.5" />
          <span className="truncate">{lead.contactName}</span>
        </div>
        <div className="flex items-center gap-2">
          <Mail className="w-3.5 h-3.5" />
          <span className="truncate">{lead.contactEmail}</span>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-border flex items-center justify-end">
        {/* <span className={cn(
          "text-xs px-2 py-1 rounded-full font-medium capitalize",
          lead.source === 'web' && "bg-primary/10 text-primary",
          lead.source === 'phone' && "bg-warning/10 text-warning",
          lead.source === 'referral' && "bg-success/10 text-success",
          lead.source === 'partner' && "bg-accent/10 text-accent",
        )}>
          {lead.source}
        </span> */}
        <span className="text-xs text-muted-foreground ">
          Owner: <span className="text-foreground font-medium">{lead.owner.split(' ')[0]}</span>
        </span>

      </div>
    </div>
  );
};
