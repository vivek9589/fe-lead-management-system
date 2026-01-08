import React, { useState } from 'react';

interface DonutChartProps {
  title: string;
  data: Array<{ source: string; count: number; color: string }>;
  centerText: string;
  centerSubtext: string;
}

export const DonutChart: React.FC<DonutChartProps> = ({ 
  title, 
  data, 
  centerText, 
  centerSubtext 
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });

  const total = data.reduce((sum, item) => sum + item.count, 0);

  if (total === 0 || data.length === 0) {
    return (
      <div className="relative">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 h-full flex flex-col">
          <h3 className="text-base font-semibold text-gray-900 mb-6">{title}</h3>
          
          <div className="flex-1 flex items-center justify-center min-h-0 mb-6">
            <div className="relative w-64 h-64">
              <svg viewBox="0 0 200 200" className="w-full h-full transform -rotate-90">
                <path
                  d="M 100 25 A 75 75 0 1 1 100 175 A 75 75 0 1 1 100 25 M 100 50 A 50 50 0 1 0 100 150 A 50 50 0 1 0 100 50 Z"
                  fill="#E5E7EB"
                  className="opacity-30"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <p className="text-xl font-bold text-gray-400 leading-tight">No Leads</p>
                {/* <p className="text-xs text-gray-400 mt-1">0 leads</p> */}
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-200 pt-4">
            <p className="text-sm font-semibold text-gray-700 mb-3">Stage</p>
            <p className="text-xs text-gray-400 text-center py-2">No stages available</p>
          </div>
        </div>
      </div>
    );
  }

  const createArc = (startAngle: number, endAngle: number) => {
    // Handle full circle case (360 degrees) - draw complete donut ring
    if (endAngle - startAngle >= 359.9) {
      return `
        M 100 25
        A 75 75 0 1 1 100 175
        A 75 75 0 1 1 100 25
        M 100 50
        A 50 50 0 1 0 100 150
        A 50 50 0 1 0 100 50
        Z
      `;
    }
    
    const start = polarToCartesian(100, 100, 75, endAngle);
    const end = polarToCartesian(100, 100, 75, startAngle);
    const innerStart = polarToCartesian(100, 100, 50, endAngle);
    const innerEnd = polarToCartesian(100, 100, 50, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
    
    return `M ${start.x} ${start.y} A 75 75 0 ${largeArcFlag} 0 ${end.x} ${end.y} L ${innerEnd.x} ${innerEnd.y} A 50 50 0 ${largeArcFlag} 1 ${innerStart.x} ${innerStart.y} Z`;
  };

  const polarToCartesian = (centerX: number, centerY: number, radius: number, angleInDegrees: number) => {
    const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
    return {
      x: centerX + radius * Math.cos(angleInRadians),
      y: centerY + radius * Math.sin(angleInRadians),
    };
  };

  const handleMouseEnter = (index: number) => {
    setHoveredIndex(index);
  };

  const handleMouseMove = (event: React.MouseEvent<SVGPathElement>) => {
    setTooltipPosition({
      x: event.clientX,
      y: event.clientY
    });
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
  };

  const segments = data.map((item, index) => {
    const percentage = (item.count / total) * 360;
    const startAngle = data.slice(0, index).reduce((sum, d) => sum + (d.count / total) * 360, 0);
    const endAngle = startAngle + percentage;
    
    return {
      ...item,
      startAngle,
      endAngle,
      percentage: ((item.count / total) * 100).toFixed(1)
    };
  });

  return (
    <div className="relative">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 h-full flex flex-col">
        <h3 className="text-base font-semibold text-gray-900 mb-6">{title}</h3>
        
        <div className="flex-1 flex items-center justify-center min-h-0 mb-6">
          <div className="relative w-64 h-64">
            <svg viewBox="0 0 200 200" className="w-full h-full transform -rotate-90">
              {segments.map((segment, index) => (
                <path
                  key={index}
                  d={createArc(segment.startAngle, segment.endAngle)}
                  fill={segment.color}
                  className="transition-opacity hover:opacity-80 cursor-pointer"
                  onMouseEnter={() => handleMouseEnter(index)}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                />
              ))}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <p className="text-xl font-bold text-gray-900 leading-tight">{centerText}</p>
              <p className="text-xs text-gray-500 mt-1">{centerSubtext}</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-200 pt-4">
          <p className="text-sm font-semibold text-gray-700 mb-3">Stage</p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
            {data.map((item, index) => (
              <div key={index} className="flex items-center gap-2.5">
                <div
                  className="w-3 h-3 rounded-full flex-shrink-0"
                  style={{ backgroundColor: item.color }}
                ></div>
                <span className="text-xs text-gray-700 truncate">{item.source}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {hoveredIndex !== null && (
        <div 
          className="fixed bg-gray-600 text-white px-2 py-1 rounded shadow-lg whitespace-nowrap z-50 pointer-events-none"
          style={{
            left: `${tooltipPosition.x + 15}px`,
            top: `${tooltipPosition.y - 10}px`,
          }}
        >
          <div className="text-[8px] font-semibold">{segments[hoveredIndex].source}</div>
          <div className="text-[8px] text-gray-300">{segments[hoveredIndex].count} leads ({segments[hoveredIndex].percentage}%)</div>
        </div>
      )}
    </div>
  );
};
