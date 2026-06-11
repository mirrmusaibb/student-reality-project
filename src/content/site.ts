export const siteConfig = {
  name: "The Student Reality Project",
  description:
    "A confidential research experience built to understand the hidden emotional reality of students preparing for demanding exams and academic paths.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://student-reality-project.vercel.app",
  supportEmail: "research@studentreality.org",
  version: "1.0.0"
};

export const trustPromises = [
  "Anonymous by default",
  "10-14 minutes",
  "Skip any question",
  "No marks, no judgment",
  "Not therapy or diagnosis"
];

export const faqItems = [
  {
    question: "Is this a survey?",
    answer:
      "It is a structured research experience, but it is designed as a guided reflection rather than a form. The goal is to understand what students usually hide, not to judge performance."
  },
  {
    question: "Will anyone know what I answered?",
    answer:
      "You do not need to provide your name, phone number, school, coaching center, roll number, or exact address. Optional waitlist email is stored separately from research responses."
  },
  {
    question: "Is this therapy or mental health treatment?",
    answer:
      "No. This platform does not diagnose, treat, or provide crisis counseling. It collects research insights and shares resources when a question feels heavy."
  },
  {
    question: "Why ask about phone use without calling it addiction?",
    answer:
      "The research hypothesis is that internet overuse can be a symptom, coping behavior, habit loop, or separate risk. We ask about triggers, function, and consequences instead of blaming students."
  },
  {
    question: "What happens after I submit?",
    answer:
      "You receive a non-diagnostic reflection, see how your contribution helps the research, and can optionally join a waitlist for future updates."
  }
];

export const researchStats = [
  { label: "Target response quality", value: "Research-grade" },
  { label: "Target completion time", value: "10-14 min" },
  { label: "Primary device", value: "Mobile first" },
  { label: "Data model", value: "Anonymous by default" }
];
