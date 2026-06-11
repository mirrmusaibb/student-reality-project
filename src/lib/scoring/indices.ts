import { flatQuestions, questionnaire } from "@/content/questionnaire";
import type { AnswerRecord, AnswerValue, DerivedIndices, Question } from "@/types/questionnaire";

const frequencyScore: Record<string, number> = {
  never: 0,
  rarely: 0.25,
  sometimes: 0.5,
  often: 0.75,
  almost_always: 1
};

const recoveryScore: Record<string, number> = {
  same_day: 0,
  next_day: 0.25,
  "2_3_days": 0.55,
  week_plus: 0.85,
  not_recovered: 1
};

const positiveOptions = new Set([
  "recover_quickly",
  "repair_plan",
  "listen_calmly",
  "practical_help",
  "small_plan",
  "safe_talk",
  "rest_sleep",
  "movement",
  "calm_review",
  "mentor",
  "curiosity",
  "personal_dream",
  "steady",
  "recover_well",
  "can_open_up",
  "yes",
  "manageable"
]);

const highConcernOptions = new Set([
  "self_blame",
  "future_panic",
  "avoid_thinking",
  "hide_it",
  "numb",
  "no_one",
  "judgment",
  "lectures",
  "shame",
  "do_not_share",
  "short_videos",
  "social_scrolling",
  "before_sleep",
  "after_bad_test",
  "lonely",
  "guilty",
  "more_anxious",
  "behind",
  "relapse",
  "delete_return",
  "dont_know",
  "bad_test",
  "wasted_day",
  "backlog",
  "family_disappointment",
  "phone_relapse",
  "fear_failure",
  "unclear_next_step",
  "family_pressure"
]);

const dimensions = [
  "pressureLoad",
  "emotionalBurden",
  "burnoutRisk",
  "supportGap",
  "digitalDysregulation"
] as const;

type CoreDimension = (typeof dimensions)[number];

function scoreAnswer(question: Question, value: AnswerValue) {
  if (value === null || value === "" || (Array.isArray(value) && value.length === 0)) return 0;

  if (typeof value === "number") {
    const min = question.scale?.min ?? 1;
    const max = question.scale?.max ?? 5;
    return max === min ? 0 : (value - min) / (max - min);
  }

  if (typeof value === "string") {
    if (value in frequencyScore) return frequencyScore[value];
    if (value in recoveryScore) return recoveryScore[value];
    if (positiveOptions.has(value)) return -0.35;
    if (highConcernOptions.has(value)) return 0.8;
    if (value === "no" || value === "not_sure" || value === "partly") return 0.55;
    return 0.35;
  }

  if (typeof value === "boolean") {
    return value ? 0.35 : 0;
  }

  const optionScores = value
    .filter((item): item is string => typeof item === "string")
    .map((item) => {
      if (positiveOptions.has(item)) return -0.35;
      if (highConcernOptions.has(item)) return 0.75;
      if (item.includes("nothing") || item.includes("none")) return 0.05;
      return 0.35;
    });

  if (!optionScores.length) return 0;
  return optionScores.reduce((total, item) => total + item, 0) / optionScores.length;
}

function clamp01(value: number) {
  return Math.max(0, Math.min(1, value));
}

function round(value: number) {
  return Math.round(value * 100) / 100;
}

export function computeDerivedIndices(answers: Record<string, AnswerRecord>): DerivedIndices {
  const totals: Record<CoreDimension, { weighted: number; weight: number }> = {
    pressureLoad: { weighted: 0, weight: 0 },
    emotionalBurden: { weighted: 0, weight: 0 },
    burnoutRisk: { weighted: 0, weight: 0 },
    supportGap: { weighted: 0, weight: 0 },
    digitalDysregulation: { weighted: 0, weight: 0 }
  };

  for (const question of flatQuestions) {
    const answer = answers[question.id];
    if (!answer || answer.skipped || !question.scoring) continue;

    const base = scoreAnswer(question, answer.normalizedValue);
    for (const dimension of dimensions) {
      const weight = question.scoring[dimension] ?? 0;
      if (weight === 0) continue;
      totals[dimension].weighted += base * weight;
      totals[dimension].weight += Math.abs(weight);
    }
  }

  const pressureLoad = round(
    clamp01(
      totals.pressureLoad.weight ? totals.pressureLoad.weighted / totals.pressureLoad.weight : 0
    )
  );
  const emotionalBurden = round(
    clamp01(
      totals.emotionalBurden.weight
        ? totals.emotionalBurden.weighted / totals.emotionalBurden.weight
        : 0
    )
  );
  const burnoutRisk = round(
    clamp01(totals.burnoutRisk.weight ? totals.burnoutRisk.weighted / totals.burnoutRisk.weight : 0)
  );
  const supportGap = round(
    clamp01(totals.supportGap.weight ? totals.supportGap.weighted / totals.supportGap.weight : 0)
  );
  const digitalDysregulation = round(
    clamp01(
      totals.digitalDysregulation.weight
        ? totals.digitalDysregulation.weighted / totals.digitalDysregulation.weight
        : 0
    )
  );

  const recoveryAnswer = answers.F2?.normalizedValue;
  const recoveryLatency = round(
    clamp01(typeof recoveryAnswer === "string" ? (recoveryScore[recoveryAnswer] ?? 0.4) : 0.4)
  );
  const autonomyAnswer = answers.M2?.normalizedValue;
  const autonomyAlignment = round(
    clamp01(typeof autonomyAnswer === "number" ? (autonomyAnswer - 1) / 4 : 0.5)
  );
  const competenceAnswer = answers.M4?.normalizedValue;
  const perceivedCompetence = round(
    clamp01(typeof competenceAnswer === "string" ? (frequencyScore[competenceAnswer] ?? 0.5) : 0.5)
  );

  return {
    pressureLoad,
    emotionalBurden,
    burnoutRisk,
    supportGap,
    digitalDysregulation,
    recoveryLatency,
    autonomyAlignment,
    perceivedCompetence,
    computedAt: new Date().toISOString(),
    scoringVersion: questionnaire.scoringVersion
  };
}

export function computeQualitySignals(answers: Record<string, AnswerRecord>) {
  const answerList = Object.values(answers);
  const answered = answerList.filter((answer) => !answer.skipped && answer.value !== null);
  const openTextAnswers = answered.filter((answer) => answer.answerType === "text");
  const sortedTimes = answered.map((answer) => answer.timeToAnswerMs).sort((a, b) => a - b);
  const medianTimePerQuestionMs = sortedTimes.length
    ? (sortedTimes[Math.floor(sortedTimes.length / 2)] ?? 0)
    : 0;
  const skippedCount = answerList.filter((answer) => answer.skipped).length;
  const completionPercent = flatQuestions.length ? answered.length / flatQuestions.length : 0;
  const tooFast = answered.length > 20 && medianTimePerQuestionMs < 800;
  const excessiveSkips = answerList.length > 10 && skippedCount / answerList.length > 0.65;

  return {
    completionPercent: round(completionPercent),
    medianTimePerQuestionMs,
    openTextCount: openTextAnswers.length,
    suspectedSpam: tooFast || excessiveSkips,
    skippedCount
  };
}

export function buildReflection(indices: DerivedIndices) {
  const themes = [
    {
      key: "pressureLoad" as const,
      label: "Pressure load",
      value: indices.pressureLoad,
      copy: "Your answers suggest that pressure and expectations are a meaningful part of the system around you."
    },
    {
      key: "supportGap" as const,
      label: "Support gap",
      value: indices.supportGap,
      copy: "Your answers suggest that feeling understood may matter as much as having people physically around you."
    },
    {
      key: "digitalDysregulation" as const,
      label: "Digital coping",
      value: indices.digitalDysregulation,
      copy: "Your answers suggest that phone or internet use may be tied to emotional triggers, fatigue, or recovery moments."
    },
    {
      key: "burnoutRisk" as const,
      label: "Recovery load",
      value: indices.burnoutRisk,
      copy: "Your answers suggest that rest, sleep, and recovery may be important research signals in your story."
    }
  ];

  return themes
    .sort((a, b) => b.value - a.value)
    .slice(0, 3)
    .map((theme) => ({
      ...theme,
      level: theme.value > 0.68 ? "high" : theme.value > 0.38 ? "moderate" : "low"
    }));
}
