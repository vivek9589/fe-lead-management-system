import React, { useState } from 'react';

interface SetupStepCardProps {
  title: string;
  data: Array<{ 
    label: string; 
    actual: number;
    forecast: number;
  }>;
}

export const SetupStepCard: React.FC<SetupStepCardProps> = ({ title, data }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });

  const yAxisLabels = [1.25, 1, 0.75, 0.5, 0.25, 0];

  const formatYAxisLabel = (value: number) => {
    if (value >= 1) {
      return `${value.toFixed(0)}M`;
    } else if (value > 0) {
      return `${Math.round(value * 1000)}K`;
    }
    return '0';
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    setTooltipPosition({
      x: event.clientX,
      y: event.clientY
    });
  };

  const formatTooltipValue = (value: number) => {
    if (value >= 1000000) {
      const millions = value / 1000000;
      return `${millions.toFixed(2)}M`;
    } else if (value >= 1000) {
      return `${(value / 1000).toFixed(0)}K`;
    }
    return value.toString();
  };

  return (
    <>
      <div className="relative h-full">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 h-full flex flex-col">
          <h3 className="text-lg font-semibold text-gray-900 mb-8">{title}</h3>
          
          <div className="flex-1 flex gap-6 min-h-0">
            <div className="flex flex-col justify-between">
              {yAxisLabels.map((label, index) => (
                <div key={index} className="text-sm text-gray-400 text-right pr-4 leading-none h-0">
                  {formatYAxisLabel(label)}
                </div>
              ))}
            </div>

            <div className="flex-1 relative">
              <div className="absolute inset-0 flex flex-col justify-between">
                {yAxisLabels.map((_, index) => (
                  <div key={index} className="border-t border-gray-200 w-full h-0"></div>
                ))}
              </div>

              <div className="relative h-full flex items-end justify-around gap-8 px-8">
                {data.map((item, index) => {
                  const totalValue = item.actual + item.forecast;
                  const maxValue = 1.25 * 1000000;
                  const totalHeight = (totalValue / maxValue) * 100;
                  const actualPercentage = (item.actual / totalValue) * 100;
                  const forecastPercentage = (item.forecast / totalValue) * 100;
                  
                  return (
                    <div 
                      key={index} 
                      className="flex flex-col items-center justify-end relative"
                      style={{ width: '70px', height: '100%' }}
                      onMouseEnter={() => setHoveredIndex(index)}
                      onMouseMove={handleMouseMove}
                      onMouseLeave={() => setHoveredIndex(null)}
                    >
                      <div 
                        className="w-full flex flex-col rounded-t-xl overflow-hidden cursor-pointer"
                        style={{ height: `${totalHeight}%` }}
                      >
                        <div
                          className="w-full bg-teal-700 transition-all duration-300 hover:bg-teal-800"
                          style={{ height: `${forecastPercentage}%` }}
                        ></div>
                        <div
                          className="w-full bg-gray-200 transition-all duration-300 hover:bg-gray-300"
                          style={{ height: `${actualPercentage}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="pt-4 mt-1">
            <div className="flex justify-around px-8">
              {data.map((item, index) => (
                <div key={index} className="text-center" style={{ width: '70px' }}>
                  <p className="text-sm text-gray-500 font-normal">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {hoveredIndex !== null && (
        <div 
          className="fixed bg-gray-800 text-white px-3 py-2 rounded shadow-lg whitespace-nowrap z-50 pointer-events-none text-xs"
          style={{
            left: `${tooltipPosition.x + 15}px`,
            top: `${tooltipPosition.y - 10}px`,
          }}
        >
          <div className="font-semibold mb-1">{data[hoveredIndex].label}</div>
          <div className="text-gray-300">
            Actual: {formatTooltipValue(data[hoveredIndex].actual)} | 
            Forecast: {formatTooltipValue(data[hoveredIndex].forecast)}
          </div>
        </div>
      )}
    </>
  );
};

