import type { DerivedIndices, ResponseSession } from "@/types/questionnaire";

export type AdminRole = "owner" | "researcher" | "analyst" | "exporter" | "safetyReviewer" | "viewer";

export type AdminOverview = {
  starts: number;
  submissions: number;
  completionRate: number;
  medianCompletionTimeMs: number;
  waitlistOptIns: number;
  safetyResourceOpens: number;
};

export type ResponseSummary = ResponseSession & {
  id: string;
  derivedIndices: Partial<DerivedIndices>;
};

export type ThemeSummary = {
  label: string;
  count: number;
  trend: "up" | "flat" | "down";
  example?: string;
};
