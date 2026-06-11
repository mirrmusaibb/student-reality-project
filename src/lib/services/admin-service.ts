"use client";

import { collection, getDocs, limit, orderBy, query, where } from "firebase/firestore";
import { getFirebaseDb } from "@/lib/firebase/client";
import type { AdminOverview, ResponseSummary, ThemeSummary } from "@/types/admin";

export async function fetchAdminOverview(): Promise<AdminOverview> {
  const db = getFirebaseDb();
  if (!db) {
    return {
      starts: 0,
      submissions: 0,
      completionRate: 0,
      medianCompletionTimeMs: 0,
      waitlistOptIns: 0,
      safetyResourceOpens: 0
    };
  }

  const [sessions, submitted, waitlist, safety] = await Promise.all([
    getDocs(query(collection(db, "response_sessions"), limit(500))),
    getDocs(
      query(collection(db, "response_sessions"), where("status", "==", "submitted"), limit(500))
    ),
    getDocs(query(collection(db, "waitlist"), limit(500))),
    getDocs(query(collection(db, "safety_events"), limit(500)))
  ]);

  return {
    starts: sessions.size,
    submissions: submitted.size,
    completionRate: sessions.size ? Math.round((submitted.size / sessions.size) * 100) : 0,
    medianCompletionTimeMs: 0,
    waitlistOptIns: waitlist.size,
    safetyResourceOpens: safety.size
  };
}

export async function fetchResponseSummaries(): Promise<ResponseSummary[]> {
  const db = getFirebaseDb();
  if (!db) return [];
  const snapshot = await getDocs(
    query(collection(db, "response_sessions"), orderBy("startedAt", "desc"), limit(100))
  );
  return snapshot.docs.map((docSnap) => ({
    ...(docSnap.data() as Omit<ResponseSummary, "id">),
    id: docSnap.id
  }));
}

export function deriveThemes(responses: ResponseSummary[]): ThemeSummary[] {
  const counters = new Map<string, number>();
  for (const response of responses) {
    const indices = response.derivedIndices ?? {};
    if ((indices.supportGap ?? 0) > 0.6)
      counters.set("Hidden loneliness", (counters.get("Hidden loneliness") ?? 0) + 1);
    if ((indices.digitalDysregulation ?? 0) > 0.6)
      counters.set("Digital coping loops", (counters.get("Digital coping loops") ?? 0) + 1);
    if ((indices.burnoutRisk ?? 0) > 0.6)
      counters.set("Recovery and exhaustion", (counters.get("Recovery and exhaustion") ?? 0) + 1);
    if ((indices.pressureLoad ?? 0) > 0.6)
      counters.set(
        "Pressure and expectations",
        (counters.get("Pressure and expectations") ?? 0) + 1
      );
  }

  return [...counters.entries()]
    .map(([label, count]) => ({ label, count, trend: "flat" as const }))
    .sort((a, b) => b.count - a.count);
}
