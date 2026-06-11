"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { questionnaire } from "@/content/questionnaire";
import type { AnswerRecord, AnswerValue, ResponseSession } from "@/types/questionnaire";

type SurveyState = {
  session: ResponseSession | null;
  userId: string | null;
  currentSectionIndex: number;
  currentQuestionIndex: number;
  answers: Record<string, AnswerRecord>;
  startedQuestionAt: number;
  setSession: (session: ResponseSession | null, userId?: string | null) => void;
  setPosition: (sectionIndex: number, questionIndex: number) => void;
  setAnswer: (answer: AnswerRecord) => void;
  setStartedQuestionAt: (time: number) => void;
  reset: () => void;
};

export const useSurveyStore = create<SurveyState>()(
  persist(
    (set) => ({
      session: null,
      userId: null,
      currentSectionIndex: 0,
      currentQuestionIndex: 0,
      answers: {},
      startedQuestionAt: Date.now(),
      setSession: (session, userId = null) => set({ session, userId }),
      setPosition: (sectionIndex, questionIndex) =>
        set({
          currentSectionIndex: Math.max(0, Math.min(questionnaire.sections.length - 1, sectionIndex)),
          currentQuestionIndex: Math.max(0, questionIndex),
          startedQuestionAt: Date.now()
        }),
      setAnswer: (answer) =>
        set((state) => ({
          answers: {
            ...state.answers,
            [answer.questionId]: answer
          }
        })),
      setStartedQuestionAt: (time) => set({ startedQuestionAt: time }),
      reset: () =>
        set({
          session: null,
          userId: null,
          currentSectionIndex: 0,
          currentQuestionIndex: 0,
          answers: {},
          startedQuestionAt: Date.now()
        })
    }),
    {
      name: "srp.surveyState",
      partialize: (state) => ({
        session: state.session,
        userId: state.userId,
        currentSectionIndex: state.currentSectionIndex,
        currentQuestionIndex: state.currentQuestionIndex,
        answers: state.answers
      })
    }
  )
);

export function normalizeAnswer(value: AnswerValue) {
  if (Array.isArray(value)) return value.map(String);
  if (typeof value === "string") return value.trim();
  return value;
}
