export type AnalyticsEventName =
  | "landing_viewed"
  | "start_clicked"
  | "consent_viewed"
  | "consent_accepted"
  | "consent_exited"
  | "questionnaire_started"
  | "section_started"
  | "question_viewed"
  | "question_answered"
  | "question_skipped"
  | "text_field_focused"
  | "text_field_abandoned"
  | "section_completed"
  | "autosave_success"
  | "autosave_failed"
  | "resume_prompt_shown"
  | "session_resumed"
  | "questionnaire_submitted"
  | "reflection_viewed"
  | "waitlist_started"
  | "waitlist_completed"
  | "share_clicked"
  | "privacy_opened"
  | "resources_opened"
  | "crisis_resources_opened";

export type AnalyticsEvent = {
  eventName: AnalyticsEventName;
  sessionId?: string;
  anonymousUserId?: string;
  timestamp: string;
  page?: string;
  sectionId?: string;
  questionId?: string;
  eventParams?: Record<string, string | number | boolean | null>;
};
