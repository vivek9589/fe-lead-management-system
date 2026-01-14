import { Building2, Mail, User, GripVertical } from 'lucide-react';
import { useRef } from 'react';
import { cn } from '../../utils/utils';
import type { Lead } from '../../types/lead';
import { useAppSelector } from '../../hooks';
import type { RootState } from '../../app/store';

interface LeadCardProps {
  lead: Lead;
  onClick?: () => void;
  onDragStart?: (e: React.DragEvent, lead: Lead) => void;
  onTouchStart?: (e: React.TouchEvent, lead: Lead, element: HTMLElement) => void;
  onTouchMove?: (e: React.TouchEvent) => void;
  onTouchEnd?: (e: React.TouchEvent) => void;
}

export const LeadCard = ({
  lead,
  onClick,
  onDragStart,
  onTouchStart,
  onTouchMove,
  onTouchEnd,
}: LeadCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const { user } = useAppSelector((state: RootState) => state.auth);

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('en-US', {
      notation: 'compact',
      maximumFractionDigits: 2,
    }).format(value);

  const handleDragStart = (e: React.DragEvent) => {
    if (!cardRef.current) return;

    e.dataTransfer.effectAllowed = 'move';

    const dragImage = cardRef.current.cloneNode(true) as HTMLElement;

    // Force FULL visibility
    dragImage.style.opacity = '1';
    dragImage.style.filter = 'none';
    dragImage.style.transform = 'scale(1.05)';
    dragImage.style.boxShadow = '0 0 0 rgba(0,0,0,0.35)';
    dragImage.style.background = getComputedStyle(cardRef.current).backgroundColor;
    dragImage.style.borderRadius = '12px';
    dragImage.style.pointerEvents = 'none';

    // Required so browser can render it
    dragImage.style.position = 'absolute';
    dragImage.style.top = '-1000px';
    dragImage.style.left = '-1000px';

    document.body.appendChild(dragImage);

    // 🔥 THIS removes the faded ghost
    e.dataTransfer.setDragImage(dragImage, 20, 20);

    // Cleanup
    setTimeout(() => document.body.removeChild(dragImage), 0);

    onDragStart?.(e, lead);
  };



  const handleTouchStart = (e: React.TouchEvent) => {
    if (cardRef.current && onTouchStart) {
      onTouchStart(e, lead, cardRef.current);
    }
  };


  const LEAD_SOURCE_STYLES: Record<string, string> = {
    WEB: 'bg-blue-500/10 text-blue-500',
    REFERRAL: 'bg-purple-500/10 text-purple-500',
    COMPANY: 'bg-indigo-500/10 text-indigo-500',
    ENQUIRY: 'bg-yellow-500/10 text-yellow-600',
    UPWORK: 'bg-green-500/10 text-green-500',
    LINKEDIN: 'bg-sky-500/10 text-sky-500',
    OTHER: 'bg-gray-500/10 text-gray-500',
  };

  return (
    <div
      ref={cardRef}
      draggable
      onDragStart={handleDragStart}
      onTouchStart={handleTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onClick={onClick}
      className={cn(
        'bg-card border border-border rounded-xl p-4',
        'cursor-grab active:cursor-grabbing',
        'hover:shadow-lg hover:border-primary/30 hover:-translate-y-1',
        'transition-all duration-200 group touch-none',
        'overflow-hidden',
      )}
    >
      {/* TOP SECTION */}
      <div className="flex items-start justify-between mb-3 gap-2">
        <div className="flex items-start gap-2 flex-1 min-w-0">
          <GripVertical className="w-4 h-4 text-muted-foreground/50 flex-shrink-0 mt-1" />

          <div className="flex-1 min-w-0">
            {/* Opportunity Name */}
            <h4
              className="
                font-semibold text-foreground
                break-words whitespace-normal
                line-clamp-2
                group-hover:text-primary transition-colors
              "
              title={lead.opportunityName}
            >
              {lead.opportunityName}
            </h4>

            {/* Company */}
            <p
              className="
                text-sm text-muted-foreground
                flex items-center gap-1 mt-1
                break-words truncate
              "
              title={lead.company}
            >
              <Building2 className="w-3 h-3 flex-shrink-0" />
              <span className="truncate">{lead.company}</span>
            </p>
          </div>
        </div>

        {/* Value */}
        <div className="text-right flex-shrink-0 max-w-[90px]">
          <span
            className="
              block text-sm sm:text-base font-bold text-success
              truncate
            "
            title={String(lead.value)}
          >
            ${formatCurrency(lead.value)}
          </span>
        </div>
      </div>

      {/* CONTACT INFO */}
      <div className="space-y-2 text-sm text-muted-foreground">
        <div className="flex items-center gap-2 min-w-0">
          <User className="w-3.5 h-3.5 flex-shrink-0" />
          <span className="truncate" title={lead.contactName}>
            {lead.contactName}
          </span>
        </div>

        <div className="flex items-center gap-2 min-w-0">
          <Mail className="w-3.5 h-3.5 flex-shrink-0" />
          <span className="truncate" title={lead.contactEmail}>
            {lead.contactEmail}
          </span>
        </div>
      </div>

      {/* ADMIN FOOTER */}
      {user?.role === 'ADMIN' && (
        <div className="mt-3 pt-3 border-t border-border flex items-center justify-between gap-2">
          <span
            className={cn(
              'text-xs px-2 py-1 rounded-full font-medium capitalize',
              'truncate max-w-[100px]',
              LEAD_SOURCE_STYLES[lead.source] ||
              'bg-muted text-muted-foreground'
            )}
            title={lead.source}
          >
            {lead.source}
          </span>

          <span className="text-xs text-muted-foreground truncate">
            Owner:{' '}
            <span className="text-foreground font-medium truncate">
              {lead.owner.split(' ')[0]}
            </span>
          </span>
        </div>
      )}
    </div>
  );
};
