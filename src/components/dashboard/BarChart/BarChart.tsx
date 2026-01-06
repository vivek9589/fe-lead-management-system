import React, { useEffect, useState } from 'react';
import type { LeadByOwner } from '../../../types/dashboard';

interface BarChartProps {
  title: string;
  data: LeadByOwner[]
}

export const BarChart: React.FC<BarChartProps> = ({ title, data }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });

  const maxValue = Math.max(...data.map(d => d.count));
  const roundedMax = Math.ceil(maxValue / 50) * 50 || 50; 
  const yAxisLabels = [roundedMax, roundedMax / 2, 1];  //0

  const handleMouseEnter = (index: number) => {
    setHoveredIndex(index);
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    setTooltipPosition({
      x: event.clientX,
      y: event.clientY
    });
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
  };

  useEffect(() => {
    console.log("owner", data.map((item) => item.owner))
  }, [data])

  return (
    <>
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 h-full flex flex-col">
      <h3 className="text-base font-semibold text-gray-900 mb-6">{title}</h3>
        
        <div className="flex-1 flex gap-3">
         
          <div className="flex flex-col justify-between py-1">
            {yAxisLabels.map((label, index) => (
              <div key={index} className="text-xs text-gray-500 text-right w-8 leading-none">
                {label}
              </div>
            ))}
          </div>

          <div className="flex-1 relative">
            <div className="absolute inset-0 flex flex-col justify-between">
              {yAxisLabels.map((_, index) => (
                <div key={index} className="border-t border-gray-200 w-full"></div>
              ))}
            </div>

            <div className="relative h-full flex items-end justify-around pb-1 pt-1">
              {data.map((item, index) => (
                <div 
                  key={index} 
                  className="flex-1 flex flex-col items-center justify-end h-full mx-2 relative"
                  onMouseEnter={() => handleMouseEnter(index)}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                >
                  <div
                    className={` rounded-t transition-all duration-300 hover:bg-orange-400 cursor-pointer ${item.owner.length === 1 ? "w-8" : "w-16"}`}
                    style={{ height: `${(item.count / roundedMax) * 100}%`,backgroundColor: item.color || '#FB923C' }}
                  ></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-around mt-2 ml-11">
          {data.map((item, index) => (

            <div key={index} className="flex-1 text-center">
              <p className="text-xs text-gray-700">{item.owner}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 text-center border-gray-200 pt-3">
          <p className="text-xs font-medium text-gray-700">Lead Owner</p>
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
          <div className="text-[8px] font-semibold">{data[hoveredIndex].owner}</div>
          <div className="text-[8px] text-gray-300">{data[hoveredIndex].count} leads</div>
        </div>
      )}
    </>
  );
};