import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { BackendSourceItem, SourceConversionData } from "../types/dashboard";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}


export function mapLeadsToSourceConversionData(
  leadsBySource: BackendSourceItem[] = [],
  convertedLeadsBySource: BackendSourceItem[] = []
) {
  return leadsBySource.map((lead) => {
    const converted = convertedLeadsBySource.find(
      (c) => c.source === lead.source
    );

    return {
      source: lead.source,
      total: lead.count,
      converted: converted?.count ?? 0,
      color: lead.color,
    };
  });
}

const SOURCE_COLORS = [
  '#6366F1',
  '#22C55E',
  '#F59E0B',
  '#EF4444',
  '#06B6D4',
  '#8B5CF6',
  '#10B981',
];

export function generateSourceColorMap(data: SourceConversionData[]) {
  const map: Record<string, string> = {};
  let index = 0;

  data.forEach((item) => {
    if (!map[item.source]) {
      map[item.source] =
        SOURCE_COLORS[index % SOURCE_COLORS.length];
      index++;
    }
  });

  return map;
}