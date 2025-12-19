import React from 'react';

interface BarChartProps {
  title: string;
  data: Array<{ owner: string; count: number }>;
}

export const BarChart: React.FC<BarChartProps> = ({ title, data }) => {
  const maxValue = Math.max(...data.map(d => d.count));
  const roundedMax = Math.ceil(maxValue / 50) * 50;
  const yAxisLabels = [roundedMax, roundedMax / 2, 0];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 h-full flex flex-col">
      <h3 className="text-xs font-medium text-gray-800 mb-6">{title}</h3>
      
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
              <div key={index} className="flex-1 flex flex-col items-center justify-end h-full mx-2">
                <div
                  className="w-full bg-orange-300 rounded-t transition-all duration-300 hover:opacity-80"
                  style={{ height: `${(item.count / roundedMax) * 100}%` }}
                ></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-around mt-2 ml-11">
        {data.map((item, index) => (
          <div key={index} className="flex-1 text-center">
            <p className="text-sm text-gray-700">{item.owner}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 text-center border-gray-200 pt-3">
        <p className="text-sm font-medium text-gray-700">Lead Owner</p>
      </div>
    </div>
  );
};