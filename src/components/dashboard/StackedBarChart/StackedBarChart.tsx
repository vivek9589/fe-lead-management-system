import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';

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
  { light: '#dbeafe', dark: '#3b82f6' }, // Blue
  { light: '#ede9fe', dark: '#8b5cf6' }, // Purple
  { light: '#fee2e2', dark: '#ef4444' }, // Red
  { light: '#d1fae5', dark: '#10b981' }, // Green
  { light: '#fef3c7', dark: '#f59e0b' }, // Yellow
  { light: '#ffedd5', dark: '#ea580c' }, // Orange
  { light: '#fce7f3', dark: '#db2777' }, // Pink
  { light: '#e0e7ff', dark: '#6366f1' }  // Indigo
];



const generateOwnerColors = (data: any[]) => {
  const map: Record<string, { light: string; dark: string }> = {};
  data.forEach((item, index) => {
    map[item.owner] = COLOR_PALETTE[index % COLOR_PALETTE.length];
  });
  return map;
};

export const StackedBarChart: React.FC<StackedBarChartProps> = ({
  title,
  data,
  ownerColors
}) => {
  const colors = generateOwnerColors(data);
  const hasData = data.some(
    d => d.remainingLeads > 0 || d.convertedLeads > 0
  );

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 h-full">
      <h3 className="text-base font-semibold text-gray-900 mb-6">{title}</h3>

      {hasData ? (
        <div className="flex gap-6">
          {/* LEFT : BAR CHART */}
          <div className="flex-1 h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 20, right: 20, left: 0, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis tick={false} />
                <YAxis />
                <Tooltip
                  cursor={false}
                  content={({ active, payload }) => {
                    if (active && payload?.length) {
                      const d = payload[0].payload;
                      return (
                        <div className="bg-gray-700 text-white px-2 py-1 rounded text-xs">
                          <p className="font-semibold">{d.owner}</p>
                          <p>Total: {d.remainingLeads + d.convertedLeads}</p>
                          <p>Converted: {d.convertedLeads}</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />

                <Bar dataKey="convertedLeads" stackId="a">
                  {data.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={colors[entry.owner]?.dark}
                    />
                  ))}
                </Bar>

                <Bar dataKey="remainingLeads" stackId="a">
                  {data.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={colors[entry.owner]?.light}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* RIGHT : OWNER NAMES */}
          <div className="w-48 flex flex-col justify-center gap-3">
            {data.map((entry, index) => (
              <div key={index} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: colors[entry.owner]?.dark }}
                />
                <span className="text-sm text-gray-700 capitalize">
                  {entry.owner}
                </span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center h-[300px] text-gray-400">
          No data available
        </div>
      )}
    </div>
  );
};

export const transformDataForStackedChart = (
  totalLeads: Array<{ owner: string; count: number; color?: string }>,
  convertedLeads: Array<{ owner: string; count: number; color?: string }>
) => {
  const map = new Map<string, any>();

  totalLeads.forEach(item => {
    map.set(item.owner, {
      owner: item.owner,
      remainingLeads: item.count,
      convertedLeads: 0,
      color: item.color
    });
  });

  convertedLeads.forEach(item => {
    const entry = map.get(item.owner);
    if (entry) {
      entry.convertedLeads = item.count;
      entry.remainingLeads -= item.count;
    }
  });

  return Array.from(map.values());
};
