import type { QuestionOption, QuestionnaireVersion } from "@/types/questionnaire";

const frequencyOptions: QuestionOption[] = [
  { label: "Never", value: "never" },
  { label: "Rarely", value: "rarely" },
  { label: "Sometimes", value: "sometimes" },
  { label: "Often", value: "often" },
  { label: "Almost always", value: "almost_always" }
];

const intensityScale = {
  min: 1,
  max: 5,
  minLabel: "Not at all",
  maxLabel: "Extremely",
  labels: {
    1: "Not at all",
    2: "Slightly",
    3: "Moderately",
    4: "Very",
    5: "Extremely"
  }
};

const agreementScale = {
  min: 1,
  max: 5,
  minLabel: "Strongly disagree",
  maxLabel: "Strongly agree",
  labels: {
    1: "Strongly disagree",
    2: "Disagree",
    3: "Not sure",
    4: "Agree",
    5: "Strongly agree"
  }
};

export const questionnaire: QuestionnaireVersion = {
  versionId: "v1.0",
  consentVersionId: "consent-v1.0",
  scoringVersion: "scoring-v1.0",
  estimatedMinutes: "10-14 minutes",
  sections: [
    {
      id: "about_you",
      title: "About You",
      shortTitle: "About",
      description:
        "A few context questions so the research can understand different student realities without collecting your identity.",
      reassurance: "No name, phone number, school, coaching center, roll number, or exact address is required.",
      questions: [
        {
          id: "A1",
          sectionId: "about_you",
          type: "single_select",
          prompt: "Which best describes your current academic path?",
          required: true,
          options: [
            { label: "JEE preparation", value: "jee" },
            { label: "NEET preparation", value: "neet" },
            { label: "UPSC preparation", value: "upsc" },
            { label: "CA preparation", value: "ca" },
            { label: "University or college student", value: "university" },
            { label: "School student", value: "school" },
            { label: "Other competitive exam", value: "other_exam" },
            { label: "Prefer not to say", value: "prefer_not" }
          ]
        },
        {
          id: "A2",
          sectionId: "about_you",
          type: "single_select",
          prompt: "What is your age range?",
          required: true,
          options: [
            { label: "15-17", value: "15_17" },
            { label: "18-20", value: "18_20" },
            { label: "21-23", value: "21_23" },
            { label: "24-28", value: "24_28" },
            { label: "Prefer not to say", value: "prefer_not" }
          ]
        },
        {
          id: "A3",
          sectionId: "about_you",
          type: "multi_select",
          prompt: "What is your current study setup?",
          required: true,
          options: [
            { label: "School", value: "school" },
            { label: "Coaching", value: "coaching" },
            { label: "Self-study", value: "self_study" },
            { label: "College", value: "college" },
            { label: "Job plus study", value: "job_plus_study" },
            { label: "Repeat/drop year or additional attempt phase", value: "repeat_phase" },
            { label: "Other", value: "other" }
          ]
        },
        {
          id: "A4",
          sectionId: "about_you",
          type: "single_select",
          prompt: "Where do you usually study?",
          required: true,
          options: [
            { label: "Home", value: "home" },
            { label: "Hostel or PG", value: "hostel_pg" },
            { label: "Coaching library", value: "coaching_library" },
            { label: "College or campus", value: "college" },
            { label: "Shared room", value: "shared_room" },
            { label: "Other", value: "other" }
          ]
        },
        {
          id: "A5",
          sectionId: "about_you",
          type: "single_select",
          prompt: "Are you currently in a repeat/drop year or additional attempt phase?",
          required: true,
          options: [
            { label: "No", value: "no" },
            { label: "Yes, first additional attempt", value: "first_additional" },
            { label: "Yes, second additional attempt", value: "second_additional" },
            { label: "Yes, third or more", value: "third_plus" },
            { label: "Not applicable", value: "not_applicable" },
            { label: "Prefer not to say", value: "prefer_not" }
          ],
          scoring: { pressureLoad: 0.5, emotionalBurden: 0.3 }
        },
        {
          id: "A6",
          sectionId: "about_you",
          type: "single_select",
          prompt: "Which language would feel most natural for a future version?",
          skippable: true,
          options: [
            { label: "English", value: "english" },
            { label: "Hindi", value: "hindi" },
            { label: "Hinglish", value: "hinglish" },
            { label: "Regional language", value: "regional" },
            { label: "No preference", value: "no_preference" }
          ]
        }
      ]
    },
    {
      id: "daily_life",
      title: "Daily Life",
      shortTitle: "Daily",
      description:
        "This section looks at routine, sleep, energy, and the parts of a day that quietly shape everything else.",
      reassurance: "There are no ideal answers here. Realistic answers are more useful than perfect ones.",
      questions: [
        {
          id: "D1",
          sectionId: "daily_life",
          type: "single_select",
          prompt: "On a typical study day, how many focused study hours do you realistically complete?",
          required: true,
          options: [
            { label: "Less than 1 hour", value: "lt_1" },
            { label: "1-2 hours", value: "1_2" },
            { label: "3-4 hours", value: "3_4" },
            { label: "5-6 hours", value: "5_6" },
            { label: "7+ hours", value: "7_plus" },
            { label: "It varies too much to say", value: "varies" }
          ],
          scoring: { perceivedCompetence: 0.4 }
        },
        {
          id: "D2",
          sectionId: "daily_life",
          type: "scale",
          prompt: "How predictable has your daily routine felt recently?",
          required: true,
          scale: agreementScale,
          scoring: { pressureLoad: -0.3, autonomyAlignment: 0.5 }
        },
        {
          id: "D3",
          sectionId: "daily_life",
          type: "single_select",
          prompt: "How consistent has your sleep been in the past 2 weeks?",
          required: true,
          options: frequencyOptions,
          scoring: { burnoutRisk: -0.5, pressureLoad: -0.2 }
        },
        {
          id: "D4",
          sectionId: "daily_life",
          type: "single_select",
          prompt: "How often do you wake up already feeling tired?",
          required: true,
          options: frequencyOptions,
          scoring: { burnoutRisk: 0.8, emotionalBurden: 0.3 }
        },
        {
          id: "D5",
          sectionId: "daily_life",
          type: "single_select",
          prompt: "How often do meals, movement, or basic self-care get sacrificed because of study pressure?",
          required: true,
          options: frequencyOptions,
          scoring: { burnoutRisk: 0.7, pressureLoad: 0.4 }
        },
        {
          id: "D6",
          sectionId: "daily_life",
          type: "multi_select",
          prompt: "What most often derails your day?",
          required: true,
          options: [
            { label: "Phone or internet", value: "phone_internet" },
            { label: "Confusion about what to study", value: "unclear_next_step" },
            { label: "Low energy", value: "low_energy" },
            { label: "Bad sleep", value: "bad_sleep" },
            { label: "Family or household interruptions", value: "family_interruptions" },
            { label: "Fear of difficult topics", value: "fear_difficult_topics" },
            { label: "Mood or emotional heaviness", value: "emotional_heaviness" },
            { label: "Nothing major", value: "nothing_major" }
          ],
          scoring: { pressureLoad: 0.4, digitalDysregulation: 0.4, burnoutRisk: 0.3 }
        }
      ]
    },
    {
      id: "emotional_reality",
      title: "Emotional Reality",
      shortTitle: "Emotion",
      description:
        "This part is about the hidden load behind study life: guilt, pressure, identity, and what people may not see.",
      reassurance: "You can skip anything that feels too personal.",
      questions: [
        {
          id: "E1",
          sectionId: "emotional_reality",
          type: "scale",
          prompt: "In the past 2 weeks, how emotionally heavy has preparation or student life felt?",
          required: true,
          scale: intensityScale,
          scoring: { emotionalBurden: 1, burnoutRisk: 0.4 }
        },
        {
          id: "E2",
          sectionId: "emotional_reality",
          type: "single_select",
          prompt: "How often do you feel you are carrying more than people around you realize?",
          required: true,
          options: frequencyOptions,
          scoring: { emotionalBurden: 0.9, supportGap: 0.4 }
        },
        {
          id: "E3",
          sectionId: "emotional_reality",
          type: "single_select",
          prompt: "How often do you feel guilty when you rest?",
          required: true,
          options: frequencyOptions,
          scoring: { emotionalBurden: 0.7, pressureLoad: 0.5 }
        },
        {
          id: "E4",
          sectionId: "emotional_reality",
          type: "scale",
          prompt: "How much does your self-worth depend on academic performance right now?",
          required: true,
          scale: intensityScale,
          scoring: { emotionalBurden: 0.8, pressureLoad: 0.5 }
        },
        {
          id: "E5",
          sectionId: "emotional_reality",
          type: "multi_select",
          prompt: "After a bad result or wasted day, what is your first inner reaction?",
          required: true,
          options: [
            { label: "I blame myself harshly", value: "self_blame" },
            { label: "I panic about the future", value: "future_panic" },
            { label: "I avoid thinking about it", value: "avoid_thinking" },
            { label: "I hide it from others", value: "hide_it" },
            { label: "I try to make a repair plan", value: "repair_plan" },
            { label: "I recover quickly", value: "recover_quickly" },
            { label: "I feel numb", value: "numb" }
          ],
          scoring: { emotionalBurden: 0.7, recoveryLatency: 0.5 }
        },
        {
          id: "E6",
          sectionId: "emotional_reality",
          type: "text",
          prompt: "What is one thing people around you do not understand about your student life?",
          skippable: true,
          maxLength: 1200,
          placeholder: "You can write one line or a longer reflection. Whatever feels true.",
          scoring: { emotionalBurden: 0.2 }
        }
      ]
    },
    {
      id: "loneliness_support",
      title: "Loneliness and Support",
      shortTitle: "Support",
      description:
        "This section separates being around people from feeling understood by people.",
      reassurance: "Family or friends can care deeply and still not fully understand. Both can be true.",
      questions: [
        {
          id: "L1",
          sectionId: "loneliness_support",
          type: "single_select",
          prompt: "How often do you feel emotionally alone, even if people are around?",
          required: true,
          options: frequencyOptions,
          scoring: { supportGap: 1, emotionalBurden: 0.4 }
        },
        {
          id: "L2",
          sectionId: "loneliness_support",
          type: "single_select",
          prompt: "Is there someone who knows the real version of what you are going through?",
          required: true,
          options: [
            { label: "Yes", value: "yes" },
            { label: "Partly", value: "partly" },
            { label: "No", value: "no" },
            { label: "Not sure", value: "not_sure" }
          ],
          scoring: { supportGap: -0.8 }
        },
        {
          id: "L3",
          sectionId: "loneliness_support",
          type: "multi_select",
          prompt: "Who can you talk to without pretending you are fine?",
          required: true,
          options: [
            { label: "Parent or guardian", value: "parent_guardian" },
            { label: "Sibling or cousin", value: "sibling_cousin" },
            { label: "Friend", value: "friend" },
            { label: "Teacher or mentor", value: "teacher_mentor" },
            { label: "Counselor or professional", value: "counselor_professional" },
            { label: "Online community", value: "online_community" },
            { label: "No one right now", value: "no_one" }
          ],
          scoring: { supportGap: -0.4 }
        },
        {
          id: "L4",
          sectionId: "loneliness_support",
          type: "multi_select",
          prompt: "What usually stops you from opening up?",
          required: true,
          options: [
            { label: "Fear of being judged", value: "judgment" },
            { label: "Fear of worrying others", value: "worrying_others" },
            { label: "People turn it into advice or lectures", value: "lectures" },
            { label: "I feel ashamed", value: "shame" },
            { label: "I do not have the words", value: "no_words" },
            { label: "I do open up when needed", value: "can_open_up" }
          ],
          scoring: { supportGap: 0.7, emotionalBurden: 0.3 }
        },
        {
          id: "L5",
          sectionId: "loneliness_support",
          type: "multi_select",
          prompt: "When you share a struggle, what response do you usually receive?",
          required: true,
          options: [
            { label: "They listen calmly", value: "listen_calmly" },
            { label: "They give practical help", value: "practical_help" },
            { label: "They compare me with others", value: "comparison" },
            { label: "They panic or get angry", value: "panic_angry" },
            { label: "They tell me to work harder", value: "work_harder" },
            { label: "I usually do not share", value: "do_not_share" }
          ],
          scoring: { supportGap: 0.5 }
        },
        {
          id: "L6",
          sectionId: "loneliness_support",
          type: "text",
          prompt: "What kind of support would feel useful but not suffocating?",
          skippable: true,
          maxLength: 1000,
          placeholder: "For example: someone checking in without judging, a quiet study group, a mentor, or something else."
        }
      ]
    },
    {
      id: "internet_distraction",
      title: "Internet and Distraction",
      shortTitle: "Internet",
      description:
        "This section is not about blaming phone use. It asks what role digital life plays when pressure, loneliness, fatigue, or avoidance show up.",
      reassurance: "Some internet use helps. Some hurts. We want to understand the difference.",
      questions: [
        {
          id: "I1",
          sectionId: "internet_distraction",
          type: "multi_select",
          prompt: "Which digital activities take more time than you want?",
          required: true,
          options: [
            { label: "Short videos or reels", value: "short_videos" },
            { label: "YouTube", value: "youtube" },
            { label: "Gaming", value: "gaming" },
            { label: "Messaging or group chats", value: "messaging" },
            { label: "Social media scrolling", value: "social_scrolling" },
            { label: "Adult content", value: "adult_content" },
            { label: "News or current affairs overload", value: "news_overload" },
            { label: "Nothing takes more time than I want", value: "nothing" }
          ],
          scoring: { digitalDysregulation: 0.5 }
        },
        {
          id: "I2",
          sectionId: "internet_distraction",
          type: "multi_select",
          prompt: "When are you most likely to lose control online?",
          required: true,
          options: [
            { label: "Before sleep", value: "before_sleep" },
            { label: "After a bad test or bad study session", value: "after_bad_test" },
            { label: "When I feel lonely", value: "lonely" },
            { label: "When I feel confused about what to study", value: "confused" },
            { label: "During breaks that become too long", value: "long_breaks" },
            { label: "When I am tired", value: "tired" },
            { label: "I rarely lose control online", value: "rarely" }
          ],
          scoring: { digitalDysregulation: 0.8, supportGap: 0.2, burnoutRisk: 0.2 }
        },
        {
          id: "I3",
          sectionId: "internet_distraction",
          type: "multi_select",
          prompt: "What feeling usually comes before overusing your phone or internet?",
          required: true,
          options: [
            { label: "Boredom", value: "boredom" },
            { label: "Anxiety", value: "anxiety" },
            { label: "Loneliness", value: "loneliness" },
            { label: "Fatigue", value: "fatigue" },
            { label: "Emptiness or numbness", value: "emptiness" },
            { label: "Fear of starting", value: "fear_starting" },
            { label: "It is mostly habit", value: "habit" }
          ],
          scoring: { digitalDysregulation: 0.6, emotionalBurden: 0.3 }
        },
        {
          id: "I4",
          sectionId: "internet_distraction",
          type: "multi_select",
          prompt: "After a long online session, how do you usually feel?",
          required: true,
          options: [
            { label: "Relaxed", value: "relaxed" },
            { label: "Connected", value: "connected" },
            { label: "Guilty", value: "guilty" },
            { label: "Numb", value: "numb" },
            { label: "More anxious", value: "more_anxious" },
            { label: "Behind", value: "behind" },
            { label: "It depends", value: "depends" }
          ],
          scoring: { digitalDysregulation: 0.7, emotionalBurden: 0.3 }
        },
        {
          id: "I5",
          sectionId: "internet_distraction",
          type: "single_select",
          prompt: "How often does internet use interfere with sleep, study, or relationships?",
          required: true,
          options: frequencyOptions,
          scoring: { digitalDysregulation: 1, burnoutRisk: 0.3 }
        },
        {
          id: "I6",
          sectionId: "internet_distraction",
          type: "multi_select",
          prompt: "Which digital activities actually help you study or feel supported?",
          required: true,
          options: [
            { label: "Online lectures", value: "lectures" },
            { label: "Doubt solving", value: "doubt_solving" },
            { label: "Study communities", value: "study_communities" },
            { label: "Video calls with family or friends", value: "video_calls" },
            { label: "Productivity tools", value: "productivity_tools" },
            { label: "Mental health or reflection content", value: "reflection_content" },
            { label: "None of these", value: "none" }
          ]
        },
        {
          id: "I7",
          sectionId: "internet_distraction",
          type: "single_select",
          prompt: "Have you tried to reduce usage? What usually happens?",
          required: true,
          options: [
            { label: "I reduce it and it stays manageable", value: "manageable" },
            { label: "I reduce it for a few days, then relapse", value: "relapse" },
            { label: "I delete apps but return later", value: "delete_return" },
            { label: "I want to reduce it but do not know how", value: "dont_know" },
            { label: "I have not tried", value: "not_tried" },
            { label: "I do not feel I need to reduce it", value: "no_need" }
          ],
          scoring: { digitalDysregulation: 0.7, recoveryLatency: 0.2 }
        }
      ]
    },
    {
      id: "failure_recovery",
      title: "Failure and Recovery",
      shortTitle: "Recovery",
      description:
        "This section studies what happens after setbacks, because restarting is often harder than planning.",
      reassurance: "A setback can mean a bad mock, wasted day, backlog, rejection, or anything that shakes self-trust.",
      questions: [
        {
          id: "F1",
          sectionId: "failure_recovery",
          type: "multi_select",
          prompt: "What kind of setback affects you most?",
          required: true,
          options: [
            { label: "Bad test score", value: "bad_test" },
            { label: "Wasted day", value: "wasted_day" },
            { label: "Backlog", value: "backlog" },
            { label: "Forgetting what I studied", value: "forgetting" },
            { label: "Seeing others ahead", value: "others_ahead" },
            { label: "Family disappointment", value: "family_disappointment" },
            { label: "Health or sleep disruption", value: "health_sleep" }
          ],
          scoring: { pressureLoad: 0.4, recoveryLatency: 0.4 }
        },
        {
          id: "F2",
          sectionId: "failure_recovery",
          type: "single_select",
          prompt: "After a bad test or wasted day, how long does it usually take to restart?",
          required: true,
          options: [
            { label: "Same day", value: "same_day" },
            { label: "Next day", value: "next_day" },
            { label: "2-3 days", value: "2_3_days" },
            { label: "A week or more", value: "week_plus" },
            { label: "I usually do not fully recover before the next setback", value: "not_recovered" }
          ],
          scoring: { recoveryLatency: 1, emotionalBurden: 0.3 }
        },
        {
          id: "F3",
          sectionId: "failure_recovery",
          type: "multi_select",
          prompt: "What helps you recover fastest?",
          required: true,
          options: [
            { label: "A clear small plan", value: "small_plan" },
            { label: "Talking to someone safe", value: "safe_talk" },
            { label: "Rest or sleep", value: "rest_sleep" },
            { label: "Exercise or movement", value: "movement" },
            { label: "Reviewing mistakes calmly", value: "calm_review" },
            { label: "A mentor or teacher guiding me", value: "mentor" },
            { label: "Nothing reliably helps yet", value: "nothing_reliable" }
          ],
          scoring: { recoveryLatency: -0.5, perceivedCompetence: 0.3 }
        },
        {
          id: "F4",
          sectionId: "failure_recovery",
          type: "multi_select",
          prompt: "What makes recovery harder?",
          required: true,
          options: [
            { label: "Shame", value: "shame" },
            { label: "No clear next step", value: "no_next_step" },
            { label: "Fear of another failure", value: "fear_failure" },
            { label: "People asking what happened", value: "people_asking" },
            { label: "Phone relapse", value: "phone_relapse" },
            { label: "Poor sleep", value: "poor_sleep" },
            { label: "I recover fairly well", value: "recover_well" }
          ],
          scoring: { recoveryLatency: 0.8, digitalDysregulation: 0.3, emotionalBurden: 0.3 }
        },
        {
          id: "F5",
          sectionId: "failure_recovery",
          type: "single_select",
          prompt: "How often do you hide bad results or bad days from others?",
          required: true,
          options: frequencyOptions,
          scoring: { supportGap: 0.7, emotionalBurden: 0.4 }
        },
        {
          id: "F6",
          sectionId: "failure_recovery",
          type: "text",
          prompt: "Tell us about a time you recovered from a difficult phase. What helped?",
          skippable: true,
          maxLength: 1200,
          placeholder: "This can be small. Even restarting after one bad day counts.",
          scoring: { perceivedCompetence: 0.2 }
        }
      ]
    },
    {
      id: "motivation",
      title: "Motivation",
      shortTitle: "Motivation",
      description:
        "Motivation is not one thing. This section separates fear, values, pressure, hope, and confidence.",
      questions: [
        {
          id: "M1",
          sectionId: "motivation",
          type: "multi_select",
          prompt: "What is the biggest reason you keep going?",
          required: true,
          options: [
            { label: "Family hopes", value: "family_hopes" },
            { label: "Financial stability", value: "financial_stability" },
            { label: "Personal dream", value: "personal_dream" },
            { label: "Fear of failure", value: "fear_failure" },
            { label: "Respect or identity", value: "respect_identity" },
            { label: "Curiosity or interest", value: "curiosity" },
            { label: "I am not sure anymore", value: "not_sure" }
          ],
          scoring: { pressureLoad: 0.3, autonomyAlignment: 0.3 }
        },
        {
          id: "M2",
          sectionId: "motivation",
          type: "scale",
          prompt: "How connected do you feel to the goal you are preparing for?",
          required: true,
          scale: intensityScale,
          scoring: { autonomyAlignment: 1, perceivedCompetence: 0.2 }
        },
        {
          id: "M3",
          sectionId: "motivation",
          type: "single_select",
          prompt: "How often do you study mainly to avoid guilt, fear, or criticism?",
          required: true,
          options: frequencyOptions,
          scoring: { pressureLoad: 0.7, emotionalBurden: 0.5, autonomyAlignment: -0.4 }
        },
        {
          id: "M4",
          sectionId: "motivation",
          type: "single_select",
          prompt: "How often do you feel capable of improving with time and right support?",
          required: true,
          options: frequencyOptions,
          scoring: { perceivedCompetence: 1, recoveryLatency: -0.3 }
        },
        {
          id: "M5",
          sectionId: "motivation",
          type: "multi_select",
          prompt: "What usually destroys your motivation?",
          required: true,
          options: [
            { label: "Comparison", value: "comparison" },
            { label: "Backlog", value: "backlog" },
            { label: "Low marks", value: "low_marks" },
            { label: "Unclear next step", value: "unclear_next_step" },
            { label: "Family pressure", value: "family_pressure" },
            { label: "Poor sleep or health", value: "poor_sleep_health" },
            { label: "I stay fairly steady", value: "steady" }
          ],
          scoring: { pressureLoad: 0.5, burnoutRisk: 0.3, perceivedCompetence: -0.2 }
        },
        {
          id: "M6",
          sectionId: "motivation",
          type: "text",
          prompt: "What would make consistency feel more realistic?",
          skippable: true,
          maxLength: 1000,
          placeholder: "A smaller plan, less pressure, better sleep, accountability, clarity, or something else."
        }
      ]
    },
    {
      id: "existing_solutions",
      title: "Existing Solutions",
      shortTitle: "Solutions",
      description:
        "This section studies what students have already tried, because failed support often reveals what students actually need.",
      questions: [
        {
          id: "S1",
          sectionId: "existing_solutions",
          type: "multi_select",
          prompt: "What have you tried to improve consistency, focus, or emotional state?",
          required: true,
          options: [
            { label: "Timetables or planners", value: "planners" },
            { label: "Focus timers", value: "focus_timers" },
            { label: "App blockers", value: "app_blockers" },
            { label: "Study groups", value: "study_groups" },
            { label: "Mentors or teachers", value: "mentors" },
            { label: "Meditation or journaling", value: "reflection" },
            { label: "Professional or counselor support", value: "professional_support" },
            { label: "Nothing specific yet", value: "nothing_specific" }
          ]
        },
        {
          id: "S2",
          sectionId: "existing_solutions",
          type: "multi_select",
          prompt: "Which helped even a little?",
          required: true,
          options: [
            { label: "Clear plans", value: "clear_plans" },
            { label: "Accountability", value: "accountability" },
            { label: "Talking to someone", value: "talking" },
            { label: "Sleep or rest", value: "sleep_rest" },
            { label: "Exercise or movement", value: "movement" },
            { label: "Blocking apps", value: "blocking" },
            { label: "Nothing helped much", value: "nothing_helped" }
          ]
        },
        {
          id: "S3",
          sectionId: "existing_solutions",
          type: "text",
          prompt: "Which failed or made things worse? Why?",
          skippable: true,
          maxLength: 1000,
          placeholder: "For example: streaks made guilt worse, groups became distracting, advice felt judgmental."
        },
        {
          id: "S4",
          sectionId: "existing_solutions",
          type: "single_select",
          prompt: "Have you ever tried professional or counselor support?",
          skippable: true,
          options: [
            { label: "Yes, and it helped", value: "yes_helped" },
            { label: "Yes, but it did not help much", value: "yes_not_much" },
            { label: "I wanted to but could not", value: "wanted_could_not" },
            { label: "No", value: "no" },
            { label: "Prefer not to say", value: "prefer_not" }
          ]
        },
        {
          id: "S5",
          sectionId: "existing_solutions",
          type: "multi_select",
          prompt: "What would stop you from trusting a student support initiative?",
          required: true,
          options: [
            { label: "Fear my data will be shared", value: "data_shared" },
            { label: "It feels judgmental", value: "judgmental" },
            { label: "It feels generic", value: "generic" },
            { label: "It pushes paid plans too quickly", value: "paid_push" },
            { label: "It gives unsafe advice", value: "unsafe_advice" },
            { label: "It becomes distracting", value: "distracting" },
            { label: "Nothing specific", value: "nothing_specific" }
          ]
        }
      ]
    },
    {
      id: "community_research",
      title: "Community Research",
      shortTitle: "Community",
      description:
        "This section explores whether support from other students could help, and what would make it unsafe.",
      reassurance: "This is research only. We are not launching an open community here.",
      questions: [
        {
          id: "C1",
          sectionId: "community_research",
          type: "scale",
          prompt: "Would you want a small, safe group of students who understand your journey?",
          required: true,
          scale: agreementScale
        },
        {
          id: "C2",
          sectionId: "community_research",
          type: "multi_select",
          prompt: "What would make such a group feel unsafe?",
          required: true,
          options: [
            { label: "Comparison", value: "comparison" },
            { label: "Judgment", value: "judgment" },
            { label: "Creepy or inappropriate messages", value: "creepy_messages" },
            { label: "Too much negativity", value: "negativity" },
            { label: "Advice from unqualified people", value: "bad_advice" },
            { label: "Adults mixed with minors", value: "adult_minor_mix" },
            { label: "Nothing specific", value: "nothing_specific" }
          ]
        },
        {
          id: "C3",
          sectionId: "community_research",
          type: "single_select",
          prompt: "What format would you prefer?",
          required: true,
          options: [
            { label: "Anonymous moderated check-ins", value: "anonymous_checkins" },
            { label: "Small accountability circle", value: "accountability_circle" },
            { label: "Quiet focus rooms", value: "focus_rooms" },
            { label: "Mentor-led group", value: "mentor_led" },
            { label: "One-to-one mentor support", value: "one_to_one_mentor" },
            { label: "I do not want community support", value: "no_community" }
          ]
        },
        {
          id: "C4",
          sectionId: "community_research",
          type: "multi_select",
          prompt: "What kind of matching would matter to you?",
          required: true,
          options: [
            { label: "Same exam", value: "same_exam" },
            { label: "Same age range", value: "same_age" },
            { label: "Same gender", value: "same_gender" },
            { label: "Same struggle", value: "same_struggle" },
            { label: "Same language", value: "same_language" },
            { label: "Mixed group is fine", value: "mixed_fine" },
            { label: "I would not join a group", value: "not_join" }
          ]
        },
        {
          id: "C5",
          sectionId: "community_research",
          type: "text",
          prompt: "What rules should every student community follow?",
          skippable: true,
          maxLength: 1000,
          placeholder: "For example: no rank shaming, no DMs, no toxic motivation, no judgment."
        }
      ]
    },
    {
      id: "dream_solution",
      title: "Future Support",
      shortTitle: "Future",
      description:
        "The final section asks what future student support should understand, help with, and never do.",
      reassurance: "This part helps interpret what students consider safe, useful, and respectful.",
      questions: [
        {
          id: "X1",
          sectionId: "dream_solution",
          type: "text",
          prompt: "If future support were designed for students like you, what should it understand first?",
          skippable: true,
          maxLength: 1200,
          placeholder: "What should it understand before giving advice?"
        },
        {
          id: "X2",
          sectionId: "dream_solution",
          type: "rank",
          prompt: "What would you want help with most? Choose up to three.",
          required: true,
          options: [
            { label: "Recovering after bad days", value: "recovery_bad_days" },
            { label: "Reducing phone/internet relapse", value: "phone_relapse" },
            { label: "Feeling less alone", value: "less_alone" },
            { label: "Handling family pressure", value: "family_pressure" },
            { label: "Building realistic consistency", value: "consistency" },
            { label: "Finding a safe mentor", value: "mentor" },
            { label: "Understanding my patterns", value: "patterns" }
          ]
        },
        {
          id: "X3",
          sectionId: "dream_solution",
          type: "text",
          prompt: "What should student support never do?",
          skippable: true,
          maxLength: 1000,
          placeholder: "Anything that would make you lose trust."
        },
        {
          id: "X4",
          sectionId: "dream_solution",
          type: "single_select",
          prompt: "Would you share this study with another student?",
          required: true,
          options: [
            { label: "Yes", value: "yes" },
            { label: "Maybe", value: "maybe" },
            { label: "No", value: "no" }
          ]
        },
        {
          id: "X5",
          sectionId: "dream_solution",
          type: "text",
          prompt: "Why or why not?",
          skippable: true,
          maxLength: 800,
          placeholder: "A short answer is enough."
        }
      ]
    }
  ]
};

export const flatQuestions = questionnaire.sections.flatMap((section) => section.questions);

export function findQuestion(questionId: string) {
  return flatQuestions.find((question) => question.id === questionId);
}

export function findSection(sectionId: string) {
  return questionnaire.sections.find((section) => section.id === sectionId);
}
