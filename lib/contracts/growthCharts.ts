export type GrowthChartPoint = {
  timestamp: string;
  value: number;
};

export type GrowthChartSeries = {
  key: string;
  label: string;
  points: GrowthChartPoint[];
};

export type GrowthChartMarker = {
  id: string;
  timestamp: string;
  label: string;
  kind: "mirror" | "irm" | "sandbox" | "replay" | "workshop" | "decision";
  summary?: string;
};

