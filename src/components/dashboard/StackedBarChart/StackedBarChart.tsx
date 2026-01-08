import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

interface StackedBarChartProps {
  title: string;
  data: Array<{
    owner: string;
    remainingLeads: number;
    convertedLeads: number;
    color?: string;
  }>;
  ownerColors?: Record<string, { light: string; dark: string }>;
}

const COLOR_PALETTE = [
  { light: '#93c5fd', dark: '#3b82f6' },  // Blue
  { light: '#a78bfa', dark: '#8b5cf6' },  // Purple
  { light: '#fca5a5', dark: '#ef4444' },  // Red
  { light: '#6ee7b7', dark: '#10b981' },  // Green
  { light: '#fcd34d', dark: '#f59e0b' },  // Yellow
  { light: '#fbbf24', dark: '#d97706' },  // Amber
  { light: '#fb923c', dark: '#ea580c' },  // Orange
  { light: '#f472b6', dark: '#db2777' },  // Pink
  { light: '#a5b4fc', dark: '#6366f1' },  // Indigo
  { light: '#86efac', dark: '#22c55e' },  // Lime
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

const generateOwnerColors = (data: Array<{ owner: string; color?: string }>) => {
  const colorMap: Record<string, { light: string; dark: string }> = {};

  data.forEach((item, index) => {
    if (!colorMap[item.owner]) {
      if (item.color) {
        colorMap[item.owner] = {
          light: lightenColor(item.color, 40),
          dark: item.color
        };
      } else {
        colorMap[item.owner] = COLOR_PALETTE[index % COLOR_PALETTE.length];
      }
    }
  });

  return colorMap;
};

export const StackedBarChart: React.FC<StackedBarChartProps> = ({
  title,
  data,
  ownerColors
}) => {
  const colors = ownerColors || generateOwnerColors(data);
  const hasData = data.some(
    item => item.remainingLeads > 0 || item.convertedLeads > 0
  );

  
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 h-full flex flex-col">
      <h3 className="text-base font-semibold text-gray-900 mb-6">{title}</h3>
      {hasData ? (
      <ResponsiveContainer width="100%" height={272}>
      
        <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
          <XAxis
            dataKey="owner"
            tick={false}
            axisLine={{ stroke: '#e5e7eb' }}
          />
          <YAxis
            tick={{ fill: '#6b7280', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            domain={[0, (dataMax: number) => Math.ceil(dataMax / 10) * 10 + 10]}
            ticks={[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]}
          />
          <Tooltip
            cursor={false}
            wrapperStyle={{ outline: 'none' }}
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const data = payload[0].payload;
                const totalLeads = data.remainingLeads + data.convertedLeads;
                return (
                  <div className="bg-gray-600 text-white px-2 py-1 rounded shadow-lg whitespace-nowrap">
                    <div className="text-[10px] font-semibold">{data.owner}</div>
                    <div className="text-[10px] text-gray-300">Total: {totalLeads} leads</div>
                    <div className="text-[10px] text-gray-300">Converted: {data.convertedLeads} leads</div>
                  </div>
                );
              }
              return null;
            }}
          />
          <Bar
            dataKey="convertedLeads"
            stackId="a"
            name="Converted Leads"
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-converted-${index}`}
                fill={colors[entry.owner]?.dark || '#6b7280'}
              />
            ))}
          </Bar>
          <Bar
            dataKey="remainingLeads"
            stackId="a"
            name="Remaining Leads"
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-remaining-${index}`}
                fill={colors[entry.owner]?.light || '#d1d5db'}
              />
            ))}
          </Bar>

        </BarChart>
        
      </ResponsiveContainer>
      ) : (
        <div className="flex items-center justify-center h-[272px]">
    <div className="flex flex-col items-center text-gray-400">
      
      <p className="text-sm font-medium">No data available</p>
      
    </div>
  </div>
      )}
      <div className="pt-2 border-t border-gray-200 mt-auto">
        <h4 className="text-sm font-semibold text-gray-900 mb-4">Owners</h4>
        <div className="grid grid-cols-2 gap-x-8 gap-y-3">
          {data.map((entry, index) => (
            <div key={`legend-${index}`} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ backgroundColor: colors[entry.owner]?.dark || '#6b7280' }}
              />
              <span className="text-xs text-gray-700 upp">{entry.owner}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const transformDataForStackedChart = (
  totalLeads: Array<{ owner: string; count: number; color?: string }>,
  convertedLeads: Array<{ owner: string; count: number; color?: string }>
) => {
  const ownerMap = new Map();

  totalLeads.forEach(item => {
    ownerMap.set(item.owner, {
      owner: item.owner,
      remainingLeads: item.count,
      convertedLeads: 0,
      color: item.color
    });
  });

  convertedLeads.forEach(item => {
    if (ownerMap.has(item.owner)) {
      const data = ownerMap.get(item.owner);
      data.convertedLeads = item.count;
      data.remainingLeads = data.remainingLeads - item.count;
      if (!data.color && item.color) {
        data.color = item.color;
      }
    } else {
      ownerMap.set(item.owner, {
        owner: item.owner,
        remainingLeads: 0,
        convertedLeads: item.count,
        color: item.color
      });
    }
  });

  return Array.from(ownerMap.values());
};

