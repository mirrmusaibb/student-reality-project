"use client";

import type { WaitlistFormValues } from "@/lib/validation/waitlist";

export async function joinWaitlist(values: WaitlistFormValues) {
  const response = await fetch("/api/waitlist", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values)
  });
  const payload = (await response.json()) as { ok: boolean; error?: string };
  if (!response.ok || !payload.ok) {
    throw new Error(payload.error ?? "Unable to subscribe to study updates.");
  }
  return payload;
}

export async function unsubscribeWaitlist(email: string) {
  const response = await fetch("/api/unsubscribe", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email })
  });
  const payload = (await response.json()) as { ok: boolean; error?: string };
  if (!response.ok || !payload.ok) {
    throw new Error(payload.error ?? "Unable to unsubscribe.");
  }
  return payload;
}
