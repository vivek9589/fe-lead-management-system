import { useState, useRef, useCallback } from 'react';
import type { Lead, LeadStatus } from '../types/lead';

interface TouchDragState {
  isDragging: boolean;
  draggedLead: Lead | null;
  touchStartY: number;
  touchStartX: number;
}

export const useTouchDrag = (onDropComplete: (lead: Lead, status: LeadStatus) => void) => {
  const [dragState, setDragState] = useState<TouchDragState>({
    isDragging: false,
    draggedLead: null,
    touchStartY: 0,
    touchStartX: 0,
  });
  
  const draggedElementRef = useRef<HTMLElement | null>(null);
  const ghostElementRef = useRef<HTMLDivElement | null>(null);

  const handleTouchStart = useCallback((e: React.TouchEvent, lead: Lead, element: HTMLElement) => {
    const touch = e.touches[0];
    
    setDragState({
      isDragging: true,
      draggedLead: lead,
      touchStartY: touch.clientY,
      touchStartX: touch.clientX,
    });
    
    draggedElementRef.current = element;
    
    // Create ghost element for visual feedback
    const ghost = document.createElement('div');
    ghost.className = 'fixed pointer-events-none z-[100] opacity-80 transform -translate-x-1/2 -translate-y-1/2';
    ghost.innerHTML = `
      <div class="bg-card border-2 border-primary rounded-xl p-3 shadow-2xl min-w-[200px]">
        <p class="font-semibold text-sm">${lead.opportunityName}</p>
        <p class="text-xs text-muted-foreground">${lead.company}</p>
      </div>
    `;
    ghost.style.left = `${touch.clientX}px`;
    ghost.style.top = `${touch.clientY}px`;
    document.body.appendChild(ghost);
    ghostElementRef.current = ghost;
    
    // Add visual feedback to original element
    element.style.opacity = '0.5';
    element.style.transform = 'scale(0.95)';
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!dragState.isDragging || !ghostElementRef.current) return;
    
    const touch = e.touches[0];
    ghostElementRef.current.style.left = `${touch.clientX}px`;
    ghostElementRef.current.style.top = `${touch.clientY}px`;
    
    // Highlight columns on hover
    const elementsAtPoint = document.elementsFromPoint(touch.clientX, touch.clientY);
    const columns = document.querySelectorAll('[data-status-column]');
    
    columns.forEach((col) => {
      col.classList.remove('ring-2', 'ring-primary', 'scale-[1.02]');
    });
    
    elementsAtPoint.forEach((el) => {
      const column = el.closest('[data-status-column]');
      if (column) {
        column.classList.add('ring-2', 'ring-primary', 'scale-[1.02]');
      }
    });
  }, [dragState.isDragging]);

  const handleTouchEnd = useCallback((e: React.TouchEvent) => {
    if (!dragState.isDragging || !dragState.draggedLead) return;
    
    const touch = e.changedTouches[0];
    const elementsAtPoint = document.elementsFromPoint(touch.clientX, touch.clientY);
    
    // Find drop target
    let targetStatus: LeadStatus | null = null;
    elementsAtPoint.forEach((el) => {
      const column = el.closest('[data-status-column]');
      if (column) {
        targetStatus = column.getAttribute('data-status-column') as LeadStatus;
      }
    });
    
    // Clean up ghost element
    if (ghostElementRef.current) {
      ghostElementRef.current.remove();
      ghostElementRef.current = null;
    }
    
    // Reset original element
    if (draggedElementRef.current) {
      draggedElementRef.current.style.opacity = '';
      draggedElementRef.current.style.transform = '';
      draggedElementRef.current = null;
    }
    
    // Remove highlights from columns
    const columns = document.querySelectorAll('[data-status-column]');
    columns.forEach((col) => {
      col.classList.remove('ring-2', 'ring-primary', 'scale-[1.02]');
    });
    
    // Execute drop if valid target
    if (targetStatus && dragState.draggedLead) {
      onDropComplete(dragState.draggedLead, targetStatus);
    }
    
    setDragState({
      isDragging: false,
      draggedLead: null,
      touchStartY: 0,
      touchStartX: 0,
    });
  }, [dragState.isDragging, dragState.draggedLead, onDropComplete]);

  return {
    dragState,
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
  };
};