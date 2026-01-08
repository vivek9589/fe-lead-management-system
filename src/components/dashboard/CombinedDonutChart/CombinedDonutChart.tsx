import React, { useMemo } from 'react';
import { generateSourceColorMap } from '../../../utils/utils';
import type { SourceConversionData } from '../../../types/dashboard';



interface SourceConversionCardsProps {
  title: string;
  data: SourceConversionData[];
}


export function CombinedDonutChart({
  title,
  data = [],
}: SourceConversionCardsProps) {
  const totalLeads = data.reduce((sum, item) => sum + item.total, 0);
  const totalConverted = data.reduce((sum, item) => sum + item.converted, 0);

  const overallRate =
    totalLeads > 0 ? Math.round((totalConverted / totalLeads) * 100) : 0;

  const colorMap = useMemo(
    () => generateSourceColorMap(data),
    [data]
  );

  return (
    <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>

        <div className="text-right">
          <p className="text-2xl font-bold text-foreground">
            {overallRate}%
          </p>
          <p className="text-xs text-muted-foreground">
            Overall Conversion
          </p>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {data.map((item, index) => {
          const rate =
            item.total > 0
              ? (item.converted / item.total) * 100
              : 0;

          const radius = 36;
          const circumference = 2 * Math.PI * radius;
          const strokeDashoffset =
            circumference - (rate / 100) * circumference;

          const color = colorMap[item.source];

          return (
            <div
              key={index}
              className="relative bg-muted/30 rounded-xl p-4 flex flex-col items-center"
            >
              {/* Circular Progress */}
              <div className="relative w-24 h-24 mb-3">
                <svg
                  className="w-24 h-24 transform -rotate-90"
                  viewBox="0 0 96 96"
                >
                  <circle
                    cx="48"
                    cy="48"
                    r={radius}
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="none"
                    className="text-muted"
                  />

                  <circle
                    cx="48"
                    cy="48"
                    r={radius}
                    stroke={color}
                    strokeWidth="8"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    className="transition-all duration-500"
                  />
                </svg>

                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xl font-bold text-foreground">
                    {Math.round(rate)}%
                  </span>
                </div>
              </div>

              {/* Source */}
              <p className="text-sm font-medium text-foreground text-center mb-2">
                {item.source}
              </p>

              {/* Stats */}
              <div className="flex items-center gap-3 text-xs">
                <div className="text-center">
                  <p className="font-semibold text-foreground">
                    {item.total}
                  </p>
                  <p className="text-muted-foreground">Total</p>
                </div>

                <div className="w-px h-6 bg-border" />

                <div className="text-center">
                  <p
                    className="font-semibold"
                    style={{ color }}
                  >
                    {item.converted}
                  </p>
                  <p className="text-muted-foreground">Won</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-muted-foreground">
            Conversion Progress
          </span>
          <span className="font-medium text-foreground">
            {totalConverted} of {totalLeads} leads converted
          </span>
        </div>

        <div className="h-3 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-primary/70 rounded-full transition-all duration-500"
            style={{ width: `${overallRate}%` }}
          />
        </div>
      </div>
    </div>
  );
}




