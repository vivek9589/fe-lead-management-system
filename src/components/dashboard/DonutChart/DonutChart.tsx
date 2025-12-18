import React from 'react';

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
  const total = data.reduce((sum, item) => sum + item.count, 0);
  let currentAngle = 0;

  const createArc = (startAngle: number, endAngle: number) => {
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

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 h-full flex flex-col">
      <h3 className="text-sm font-medium text-gray-800 mb-4">{title}</h3>
      <div className="flex-1 flex flex-col items-center justify-center min-h-0">
        <div className="relative w-56 h-56">
          <svg viewBox="0 0 200 200" className="w-full h-full transform -rotate-90">
            {data.map((item, index) => {
              const percentage = (item.count / total) * 360;
              const startAngle = currentAngle;
              const endAngle = currentAngle + percentage;
              currentAngle = endAngle;

              return (
                <path
                  key={index}
                  d={createArc(startAngle, endAngle)}
                  fill={item.color}
                  className="transition-opacity hover:opacity-80 cursor-pointer"
                />
              );
            })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-2xl font-bold text-gray-900 leading-tight">{centerText}</p>
            <p className="text-sm text-gray-500 mt-1">{centerSubtext}</p>
          </div>
        </div>
      </div>
      <div className=" border-gray-200 pt-4 mt-4">
        <p className="text-sm font-medium text-gray-700 mb-3">Stage</p>
        <div className="grid grid-cols-2 gap-x-3 gap-y-2">
          {data.map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              <div
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: item.color }}
              ></div>
              <span className="text-sm text-gray-700 truncate">{item.source}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
