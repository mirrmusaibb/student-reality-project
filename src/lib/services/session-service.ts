"use client";

import {
  collection,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  writeBatch,
  serverTimestamp
} from "firebase/firestore";
import { questionnaire } from "@/content/questionnaire";
import { ensureAnonymousUser, getFirebaseDb } from "@/lib/firebase/client";
import { computeDerivedIndices, computeQualitySignals } from "@/lib/scoring/indices";
import { createLocalId, getDeviceType, nowIso } from "@/lib/utils/device";
import { stripUndefinedForFirestore } from "@/lib/utils/firestore";
import type { AnswerRecord, ResponseSession } from "@/types/questionnaire";

const sessionStorageKey = "srp.activeSessionId";

export function getStoredSessionId() {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(sessionStorageKey);
}

export function setStoredSessionId(sessionId: string) {
  if (typeof window !== "undefined") window.localStorage.setItem(sessionStorageKey, sessionId);
}

export function clearStoredSessionId() {
  if (typeof window !== "undefined") window.localStorage.removeItem(sessionStorageKey);
}

export async function createOrResumeSession(source?: string) {
  const db = getFirebaseDb();
  const user = await ensureAnonymousUser();

  if (!db || !user) {
    return { session: null, userId: null };
  }

  const existingId = getStoredSessionId();
  if (existingId) {
    const existingRef = doc(db, "response_sessions", existingId);
    const existingSnap = await getDoc(existingRef);
    if (existingSnap.exists()) {
      return { session: existingSnap.data() as ResponseSession, userId: user.uid };
    }
  }

  const sessionId = createLocalId("session");
  const now = nowIso();
  const session: ResponseSession = {
    sessionId,
    anonymousUserId: user.uid,
    questionnaireVersionId: questionnaire.versionId,
    consentVersionId: questionnaire.consentVersionId,
    status: "in_progress",
    startedAt: now,
    lastActiveAt: now,
    submittedAt: null,
    sectionProgress: {
      currentSectionId: questionnaire.sections[0]!.id,
      completedSectionIds: []
    },
    deviceContext: {
      deviceType: getDeviceType(typeof navigator !== "undefined" ? navigator.userAgent : undefined),
      userAgent: typeof navigator !== "undefined" ? navigator.userAgent : undefined,
      source
    },
    segment: {},
    qualitySignals: {
      completionPercent: 0,
      medianTimePerQuestionMs: 0,
      openTextCount: 0,
      suspectedSpam: false,
      skippedCount: 0
    },
    derivedIndices: {},
    researchFlags: {
      consentedToAnonymizedAnalysis: true,
      consentedToAiAssistedAnalysis: true,
      partialAggregationAllowed: true
    }
  };

  await setDoc(doc(db, "response_sessions", sessionId), stripUndefinedForFirestore(session));
  setStoredSessionId(sessionId);
  return { session, userId: user.uid };
}

export async function saveAnswer(sessionId: string, answer: AnswerRecord) {
  const db = getFirebaseDb();
  if (!db) throw new Error("We could not save your response right now. Please refresh and try again.");
  await setDoc(
    doc(db, "response_sessions", sessionId, "answers", answer.questionId),
    stripUndefinedForFirestore(answer),
    {
      merge: true
    }
  );
}

export async function saveProgress(
  sessionId: string,
  currentSectionId: string,
  completedSectionIds: string[],
  segment?: ResponseSession["segment"]
) {
  const db = getFirebaseDb();
  if (!db) throw new Error("We could not save your progress right now. Please refresh and try again.");
  await updateDoc(
    doc(db, "response_sessions", sessionId),
    stripUndefinedForFirestore({
      lastActiveAt: nowIso(),
      "sectionProgress.currentSectionId": currentSectionId,
      "sectionProgress.completedSectionIds": completedSectionIds,
      ...(segment ? { segment } : {})
    })
  );
}

export async function submitSession(sessionId: string, answers: Record<string, AnswerRecord>) {
  const db = getFirebaseDb();
  const user = await ensureAnonymousUser();
  if (!db || !user) throw new Error("We could not submit your response right now. Please refresh and try again.");

  const derivedIndices = computeDerivedIndices(answers);
  const qualitySignals = computeQualitySignals(answers);
  const segment = {
    examType: typeof answers.A1?.normalizedValue === "string" ? answers.A1.normalizedValue : undefined,
    ageRange: typeof answers.A2?.normalizedValue === "string" ? answers.A2.normalizedValue : undefined,
    studySetup: Array.isArray(answers.A3?.normalizedValue)
      ? answers.A3.normalizedValue.filter((item): item is string => typeof item === "string")
      : []
  };

  const batch = writeBatch(db);
  batch.update(
    doc(db, "response_sessions", sessionId),
    stripUndefinedForFirestore({
      status: "submitted",
      submittedAt: nowIso(),
      lastActiveAt: nowIso(),
      segment,
      qualitySignals,
      derivedIndices
    })
  );
  batch.set(
    doc(collection(db, "public_contributions")),
    stripUndefinedForFirestore({
      anonymousUserId: user.uid,
      sessionId,
      examType: segment.examType ?? "unknown",
      submittedAt: serverTimestamp(),
      indices: {
        pressureLoad: derivedIndices.pressureLoad,
        emotionalBurden: derivedIndices.emotionalBurden,
        supportGap: derivedIndices.supportGap,
        digitalDysregulation: derivedIndices.digitalDysregulation,
        burnoutRisk: derivedIndices.burnoutRisk
      }
    })
  );
  await batch.commit();
  return { derivedIndices, qualitySignals };
}
