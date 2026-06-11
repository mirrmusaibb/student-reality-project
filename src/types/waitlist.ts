export type WaitlistInterest =
  | "research_updates"
  | "personal_reflection"
  | "support_circles"
  | "mentor_access"
  | "productivity_recovery"
  | "student_community";

export type WaitlistEntryInput = {
  email: string;
  source: string;
  interestTags: WaitlistInterest[];
  linkedSessionId?: string | null;
};

export type WaitlistEntry = {
  emailHash: string;
  emailEncrypted: string;
  createdAt: string;
  source: string;
  interestTags: WaitlistInterest[];
  consentForUpdates: boolean;
  linkedSessionIdEncrypted: string | null;
  unsubscribeAt: string | null;
};
