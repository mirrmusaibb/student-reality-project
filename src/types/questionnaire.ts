export type QuestionType = "single_select" | "multi_select" | "scale" | "text" | "rank";

export type AnswerPrimitive = string | number | boolean;
export type AnswerValue = AnswerPrimitive | AnswerPrimitive[] | null;

export type QuestionOption = {
  label: string;
  value: string;
  description?: string;
};

export type ScaleConfig = {
  min: number;
  max: number;
  minLabel: string;
  maxLabel: string;
  labels?: Record<number, string>;
};

export type ScoringDimension =
  | "pressureLoad"
  | "emotionalBurden"
  | "burnoutRisk"
  | "supportGap"
  | "digitalDysregulation"
  | "recoveryLatency"
  | "autonomyAlignment"
  | "perceivedCompetence";

export type QuestionScoring = Partial<Record<ScoringDimension, number>>;

export type BranchRule = {
  questionId: string;
  includes?: string;
  equals?: string;
  gotoSectionId?: string;
};

export type Question = {
  id: string;
  sectionId: string;
  type: QuestionType;
  prompt: string;
  helperText?: string;
  required?: boolean;
  skippable?: boolean;
  options?: QuestionOption[];
  scale?: ScaleConfig;
  maxLength?: number;
  placeholder?: string;
  scoring?: QuestionScoring;
  branch?: BranchRule;
  sensitive?: boolean;
};

export type QuestionnaireSection = {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  reassurance?: string;
  questions: Question[];
};

export type QuestionnaireVersion = {
  versionId: string;
  consentVersionId: string;
  scoringVersion: string;
  estimatedMinutes: string;
  sections: QuestionnaireSection[];
};

export type AnswerRecord = {
  questionId: string;
  sectionId: string;
  questionVersion: string;
  answerType: QuestionType;
  value: AnswerValue;
  normalizedValue: AnswerValue;
  skipped: boolean;
  answeredAt: string;
  timeToAnswerMs: number;
  clientValidationVersion: string;
};

export type DerivedIndices = Record<ScoringDimension, number> & {
  computedAt?: string;
  scoringVersion?: string;
};

export type ResponseStatus = "in_progress" | "submitted" | "abandoned" | "deleted";

export type ResponseSession = {
  sessionId: string;
  anonymousUserId: string;
  questionnaireVersionId: string;
  consentVersionId: string;
  status: ResponseStatus;
  startedAt: string;
  lastActiveAt: string;
  submittedAt: string | null;
  sectionProgress: {
    currentSectionId: string;
    completedSectionIds: string[];
  };
  deviceContext: {
    deviceType: "mobile" | "desktop" | "tablet" | "unknown";
    userAgent?: string;
    source?: string;
  };
  segment: {
    examType?: string;
    ageRange?: string;
    studySetup?: string[];
  };
  qualitySignals: {
    completionPercent: number;
    medianTimePerQuestionMs: number;
    openTextCount: number;
    suspectedSpam: boolean;
    skippedCount: number;
  };
  derivedIndices: Partial<DerivedIndices>;
  researchFlags: {
    consentedToAnonymizedAnalysis: boolean;
    consentedToAiAssistedAnalysis: boolean;
    partialAggregationAllowed: boolean;
  };
};
