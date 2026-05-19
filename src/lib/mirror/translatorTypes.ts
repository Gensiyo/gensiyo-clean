// src/lib/mirror/translatorTypes.ts
export type MirrorMetric = {
  label: string;
  value: string;
};

export type MirrorInterpretation = {
  title: string;      // e.g. "IRM-01"
  headline: string;   // main sentence
  subtitle?: string;  // optional
  metrics?: MirrorMetric[];
  actions?: string[];
  chips?: { tags?: string[] };
};

