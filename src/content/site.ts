export const siteConfig = {
  name: "The Student Experience",
  description:
    "An anonymous research study on how students experience academic pressure, support, digital life, and recovery beyond grades and ranks.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://the-student-experience.vercel.app",
  supportEmail: "research@studentexperience.org",
  version: "1.0.0"
};

export const trustPromises = [
  "Anonymous participation",
  "10-14 minutes",
  "Skip any question",
  "No marks or ranking",
  "Not therapy or diagnosis"
];

export const faqItems = [
  {
    question: "What is The Student Experience?",
    answer:
      "It is an independent research study on student life in high-pressure academic settings. The study looks beyond grades to examine pressure, loneliness, routines, digital habits, motivation, and recovery."
  },
  {
    question: "Is participation anonymous?",
    answer:
      "Yes. The study does not ask for your name, phone number, roll number, exact address, school, or coaching center. If you choose to receive study updates, your email is stored separately from your research response."
  },
  {
    question: "Is this a mental health service?",
    answer:
      "No. The Student Experience is not therapy, diagnosis, crisis counseling, or a replacement for professional care. It is a research study with optional resource links."
  },
  {
    question: "Why does the study ask about digital life?",
    answer:
      "The study does not assume that phone or internet use is the root problem. It asks whether digital use functions as coping, avoidance, connection, habit, study support, or a separate source of difficulty."
  },
  {
    question: "What happens after I submit?",
    answer:
      "Your response becomes part of an anonymous research dataset. You will see a brief contribution summary and may choose to receive future study updates."
  }
];

export const researchStats = [
  { label: "Participation time", value: "10-14 min" },
  { label: "Identity fields", value: "Not required" },
  { label: "Question format", value: "Scales + open text" },
  { label: "Publication goal", value: "Aggregate report" }
];
