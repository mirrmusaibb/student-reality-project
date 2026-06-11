"use client";

import { logEvent } from "firebase/analytics";
import { addDoc, collection } from "firebase/firestore";
import { getFirebaseAnalytics, getFirebaseDb } from "@/lib/firebase/client";
import { stripUndefinedForFirestore } from "@/lib/utils/firestore";
import type { AnalyticsEvent, AnalyticsEventName } from "@/types/analytics";

export async function trackEvent(
  eventName: AnalyticsEventName,
  params: Omit<AnalyticsEvent, "eventName" | "timestamp"> = {}
) {
  const event: AnalyticsEvent = {
    eventName,
    timestamp: new Date().toISOString(),
    ...params
  };

  const analytics = await getFirebaseAnalytics();
  if (analytics) {
    logEvent(analytics, eventName, {
      page: event.page,
      section_id: event.sectionId,
      question_id: event.questionId,
      ...event.eventParams
    });
  }

  const db = getFirebaseDb();
  if (db && event.anonymousUserId) {
    await addDoc(collection(db, "analytics_events"), stripUndefinedForFirestore(event));
  }
}
