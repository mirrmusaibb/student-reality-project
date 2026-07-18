export const consentVersion = {
  versionId: "consent-v1.0",
  title: "Consent for anonymous student research",
  summary:
    "The Student Experience studies student stress, loneliness, burnout, internet use, motivation, and recovery after setbacks. Participation is voluntary, anonymous by default, and not a mental health service.",
  commitments: [
    "You can skip any question that feels too personal.",
    "You do not need to share your name, phone number, school, coaching center, roll number, or exact address.",
    "Your answers may be analyzed in aggregate to understand student experience patterns and inform future research.",
    "Optional open-text answers may be used for anonymized theme analysis, including computer-assisted analysis with human review.",
    "If you receive study updates, your email is stored separately from your research response.",
    "The study is not therapy, diagnosis, crisis counseling, or a replacement for professional help."
  ],
  dataCollected: [
    "Questionnaire answers",
    "Anonymous session ID",
    "Consent and questionnaire version",
    "Basic device/source metadata",
    "Timing and completion analytics",
    "Optional study update email after completion"
  ],
  dataNotCollected: [
    "Name",
    "Phone number",
    "Roll number",
    "Exact address",
    "Mandatory school or coaching center",
    "Parent contact details"
  ]
};
