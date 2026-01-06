import React, { useState } from 'react';

interface SetupProgressProps {
  title: string;
  data: Array<{ source: string; count: number; color: string }>;
  centerText: string;
  centerSubtext: string;
  needleValue: number; // achieved %
  targetValue: number; // monthly target
  showNeedle?: boolean;
}

export const SetupProgress: React.FC<SetupProgressProps> = ({
  title,
  data,
  centerText,
  centerSubtext,
  needleValue,
  targetValue,
  showNeedle = true
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });

  const total = data.reduce((sum, item) => sum + item.count, 0);
  const hasData = total > 0;

  const polarToCartesian = (
    centerX: number,
    centerY: number,
    radius: number,
    angleInDegrees: number
  ) => {
    const angleInRadians = (angleInDegrees * Math.PI) / 180.0;
    return {
      x: centerX + radius * Math.cos(angleInRadians),
      y: centerY + radius * Math.sin(angleInRadians)
    };
  };

  const createArc = (startAngle: number, endAngle: number) => {
    const outerRadius = 80;
    const innerRadius = 55;

    const startOuter = polarToCartesian(100, 100, outerRadius, endAngle);
    const endOuter = polarToCartesian(100, 100, outerRadius, startAngle);
    const startInner = polarToCartesian(100, 100, innerRadius, endAngle);
    const endInner = polarToCartesian(100, 100, innerRadius, startAngle);

    const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';

    return [
      'M', startOuter.x, startOuter.y,
      'A', outerRadius, outerRadius, 0, largeArcFlag, 0, endOuter.x, endOuter.y,
      'L', endInner.x, endInner.y,
      'A', innerRadius, innerRadius, 0, largeArcFlag, 1, startInner.x, startInner.y,
      'Z'
    ].join(' ');
  };

  const segments = data.map((item, index) => {
    const prevSum = data.slice(0, index).reduce((sum, d) => sum + d.count, 0);
    const startAngle = 180 + (prevSum / total) * 180;
    const endAngle = 180 + ((prevSum + item.count) / total) * 180;

    return {
      ...item,
      startAngle,
      endAngle,
      percentage: ((item.count / total) * 100).toFixed(0)
    };
  });

  // Handle needleValue - if it's NaN, Infinity, or <= 0, set to 0
  const sanitizedNeedleValue = isNaN(needleValue) || !isFinite(needleValue) || needleValue <= 0 ? 0 : needleValue;
  
  // If needle is hidden OR needleValue is 0/invalid, position it at 0%, otherwise use needleValue
  const displayValue = showNeedle && sanitizedNeedleValue > 0 ? sanitizedNeedleValue : 0;
  const needleAngle = 180 + (Math.min(displayValue, 100) / 100) * 180;
  const needleTipRadius = 67;
  const needleTip = polarToCartesian(100, 100, needleTipRadius, needleAngle);

  return (
    <div className="relative h-full">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 h-full flex flex-col">
        
      
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-base font-semibold text-gray-900">{title}</h3>
          <span className="text-xs text-gray-500">
            Target: ${targetValue.toLocaleString()}
          </span>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center min-h-0 mb-6">
          <p className="text-sm text-gray-500 mb-2">{centerSubtext}</p>

          <div className="relative" style={{ width: '280px', height: '160px' }}>
            <svg viewBox="0 0 200 120" className="w-full h-full">
            
              {!hasData && (
                <path
                  d={createArc(180, 360)}
                  fill="#FAAF48"
                  opacity="0.5"
                />
              )}
              
              {hasData && segments.map((segment, index) => (
                <path
                  key={index}
                  d={createArc(segment.startAngle, segment.endAngle)}
                  fill={segment.color}
                  className="hover:opacity-80 cursor-pointer transition-opacity"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseMove={(e) =>
                    setTooltipPosition({ x: e.clientX, y: e.clientY })
                  }
                  onMouseLeave={() => setHoveredIndex(null)}
                />
              ))}

              <g>
                <line
                  x1="100"
                  y1="100"
                  x2={needleTip.x}
                  y2={needleTip.y}
                  stroke="#374151"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="100" cy="100" r="4" fill="#374151" />
              </g>

              <text
                x="105"
                y="118"
                textAnchor="middle"
                fill="#374151"
                style={{ fontSize: '14px', fontWeight: 700 }}
              >
                {centerText}
              </text>
            </svg>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-4">
          <p className="text-sm font-semibold text-gray-700 mb-3">Progress</p>
          <div className="flex gap-4">
            {data.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-xs text-gray-700">{item.source}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {hoveredIndex !== null && (
        <div
          className="fixed bg-gray-800 text-white px-2 py-1 rounded text-[10px] z-50 pointer-events-none"
          style={{
            left: tooltipPosition.x + 10,
            top: tooltipPosition.y - 30
          }}
        >
          {segments[hoveredIndex].source}: {segments[hoveredIndex].percentage}%
        </div>
      )}
    </div>
  );
};