import React, { useState } from 'react';

interface DataItem {
  source: string;
  count: number;
  color?: string;
}

interface CombinedDonutChartProps {
  title: string;
  totalData: DataItem[];
  convertedData: DataItem[];

}


const DEFAULT_COLORS = [
  '#8b5cf6', // Dark Blue
  '#0A91F2', // Blue
  '#10b981', // Light Blue
  '#0545E5', // Sky Blue

  '#065F46', // Dark Green
  '#59A651', // Green
  '#2EF527', // Emerald
  '#22c55e'  // Light Green
];

const lightenColor = (hex: string, percent: number = 40): string => {
  hex = hex.replace('#', '');

  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);

  const newR = Math.min(255, Math.floor(r + (255 - r) * (percent / 100)));
  const newG = Math.min(255, Math.floor(g + (255 - g) * (percent / 100)));
  const newB = Math.min(255, Math.floor(b + (255 - b) * (percent / 100)));

  return `#${newR.toString(16).padStart(2, '0')}${newG.toString(16).padStart(2, '0')}${newB.toString(16).padStart(2, '0')}`;
};

const generateSourceColors = (data: DataItem[]) => {
  const colorMap: Record<string, string> = {};

  data.forEach((item, index) => {
    if (!colorMap[item.source]) {
      colorMap[item.source] = DEFAULT_COLORS[index % DEFAULT_COLORS.length];
    }
  });

  return colorMap;
};

export const CombinedDonutChart: React.FC<CombinedDonutChartProps> = ({
  title,
  totalData,
  convertedData,

}) => {

  const [hoveredSegment, setHoveredSegment] = useState<{ type: 'total' | 'converted', index: number } | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });

  const total = totalData.reduce((sum, item) => sum + item.count, 0);
  const totalConverted = convertedData.reduce((sum, item) => sum + item.count, 0);

  const sourceColors = generateSourceColors(totalData);

  const createArc = (startAngle: number, endAngle: number, outerRadius: number, innerRadius: number) => {
    if (endAngle - startAngle >= 359.9) {
      return `
        M 100 ${100 - outerRadius}
        A ${outerRadius} ${outerRadius} 0 1 1 100 ${100 + outerRadius}
        A ${outerRadius} ${outerRadius} 0 1 1 100 ${100 - outerRadius}
        M 100 ${100 - innerRadius}
        A ${innerRadius} ${innerRadius} 0 1 0 100 ${100 + innerRadius}
        A ${innerRadius} ${innerRadius} 0 1 0 100 ${100 - innerRadius}
        Z
      `;
    }

    const start = polarToCartesian(100, 100, outerRadius, endAngle);
    const end = polarToCartesian(100, 100, outerRadius, startAngle);
    const innerStart = polarToCartesian(100, 100, innerRadius, endAngle);
    const innerEnd = polarToCartesian(100, 100, innerRadius, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';

    return `M ${start.x} ${start.y} A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 0 ${end.x} ${end.y} L ${innerEnd.x} ${innerEnd.y} A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 1 ${innerStart.x} ${innerStart.y} Z`;
  };

  const polarToCartesian = (centerX: number, centerY: number, radius: number, angleInDegrees: number) => {
    const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
    return {
      x: centerX + radius * Math.cos(angleInRadians),
      y: centerY + radius * Math.sin(angleInRadians),
    };
  };

  const handleMouseEnter = (type: 'total' | 'converted', index: number) => {
    setHoveredSegment({ type, index });
  };

  const handleMouseMove = (event: React.MouseEvent<SVGPathElement>) => {
    setTooltipPosition({
      x: event.clientX,
      y: event.clientY
    });
  };

  const handleMouseLeave = () => {
    setHoveredSegment(null);
  };

  const totalSegments = totalData.map((item, index) => {
    const percentage = (item.count / total) * 360;
    const startAngle = totalData.slice(0, index).reduce((sum, d) => sum + (d.count / total) * 360, 0);
    const endAngle = startAngle + percentage;
    const baseColor = sourceColors[item.source];

    return {
      ...item,
      startAngle,
      endAngle,
      percentage: ((item.count / total) * 100).toFixed(1),
      displayColor: lightenColor(baseColor, 40),
      baseColor
    };
  });

  const convertedSegments = convertedData
    .map((item, index) => {
      const convertedCount = item.count;
      const totalCount = totalData.find(d => d.source === item.source)?.count || 0;

      if (totalCount === 0) return null;

      // Find the corresponding total segment to get the same angle position
      const totalSegmentIndex = totalData.findIndex(d => d.source === item.source);
      const totalSegment = totalSegments[totalSegmentIndex];

      // Calculate the proportion of converted within this segment
      const convertedProportion = convertedCount / totalCount;
      const angleSpan = totalSegment.endAngle - totalSegment.startAngle;
      const convertedAngleSpan = angleSpan * convertedProportion;

      return {
        ...item,
        startAngle: totalSegment.startAngle,
        endAngle: totalSegment.startAngle + convertedAngleSpan,
        percentage: ((convertedCount / totalConverted) * 100).toFixed(1),
        displayColor: totalSegment.baseColor,
        totalCount
      };
    })
    .filter((segment): segment is NonNullable<typeof segment> => segment !== null);

  if (total === 0) {
    return (
      <div className="relative">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 h-full flex flex-col">
          <h3 className="text-base font-semibold text-gray-900 mb-6">{title}</h3>

          <div className="flex-1 flex items-center justify-center min-h-0">

            <div className="relative w-64 h-64">
              <svg viewBox="0 0 200 200" className="w-full h-full transform -rotate-90">
                <path
                  d="M 100 25 A 75 75 0 1 1 100 175 A 75 75 0 1 1 100 25 M 100 50 A 50 50 0 1 0 100 150 A 50 50 0 1 0 100 50 Z"
                  fill="#E5E7EB"
                  className="opacity-30"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <p className="text-xl font-bold text-gray-400 leading-tight">No Data</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <p className="text-sm font-semibold text-gray-700 mb-3">Legend</p>
            <p className="text-xs text-gray-400 text-center py-2">No data available</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 h-full flex flex-col">
        <h3 className="text-base font-semibold text-gray-900 mb-6">{title}</h3>

        <div className="flex-1 flex items-center justify-center min-h-0 mb-6">
          <div className="relative w-64 h-64">
            <svg viewBox="0 0 200 200" className="w-full h-full transform -rotate-90">

              {totalSegments.map((segment, index) => (
                <path
                  key={`total-${index}`}
                  d={createArc(segment.startAngle, segment.endAngle, 75, 50)}
                  fill={segment.displayColor}
                  className="transition-opacity hover:opacity-80 cursor-pointer"
                  onMouseEnter={() => handleMouseEnter('total', index)}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                />
              ))}


              {convertedSegments.map((segment, index) => (
                <path
                  key={`converted-${index}`}
                  d={createArc(segment.startAngle, segment.endAngle, 75, 50)}
                  fill={segment.displayColor}
                  className="transition-opacity hover:opacity-80 cursor-pointer"
                  onMouseEnter={() => handleMouseEnter('converted', index)}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                />
              ))}

            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <p className="text-2xl font-bold text-gray-900 leading-tight">{totalConverted}</p>
              <p className="text-xs text-gray-500 mt-0.5">of {total}</p>
              <p className="text-xs text-gray-400 mt-0.5">converted</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-4">
          <p className="text-sm font-semibold text-gray-700 mb-3">Sources</p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
            {totalData.map((item, index) => {
              const baseColor = sourceColors[item.source];
              return (
                <div key={index} className="flex items-center gap-2.5">
                  <div className="flex gap-0.5">
                    <div
                      className="w-2 h-3 rounded-l"
                      style={{ backgroundColor: lightenColor(baseColor, 40) }}
                    ></div>
                    <div
                      className="w-2 h-3 rounded-r"
                      style={{ backgroundColor: baseColor }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-700 truncate">{item.source}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {hoveredSegment !== null && (
        <div
          className="fixed bg-gray-600 text-white px-2 py-1 rounded shadow-lg whitespace-nowrap z-50 pointer-events-none"
          style={{
            left: `${tooltipPosition.x + 15}px`,
            top: `${tooltipPosition.y - 10}px`,
          }}
        >
          {hoveredSegment.type === 'total' ? (
            <>
              <div className="text-[10px] font-semibold">{totalSegments[hoveredSegment.index].source}</div>
              <div className="text-[10px] text-gray-300">
                Total: {totalSegments[hoveredSegment.index].count} leads
              </div>
              <div className="text-[10px] text-gray-300">
                Converted: {convertedData.find(d => d.source === totalSegments[hoveredSegment.index].source)?.count || 0} leads
              </div>
            </>
          ) : (
            <>
              <div className="text-[10px] font-semibold">{convertedSegments[hoveredSegment.index].source}</div>
              <div className="text-[10px] text-gray-300">
                Total: {convertedSegments[hoveredSegment.index].totalCount} leads
              </div>
              <div className="text-[10px] text-gray-300">
                Converted: {convertedSegments[hoveredSegment.index].count} leads
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};
