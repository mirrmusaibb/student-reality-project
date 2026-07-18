import { NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { adminDb } from "@/lib/firebase/admin";
import { encryptText, hashEmail } from "@/lib/security/crypto";
import { getRequestKey, rateLimit } from "@/lib/security/rate-limit";
import { stripUndefinedForFirestore } from "@/lib/utils/firestore";
import { waitlistSchema } from "@/lib/validation/waitlist";

export async function POST(request: Request) {
  try {
    const limit = rateLimit(getRequestKey(request, "waitlist"), 6, 60_000);
    if (!limit.allowed) {
      return NextResponse.json({ ok: false, error: "Please wait before trying again." }, { status: 429 });
    }

    const body = await request.json();
    const parsed = waitlistSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid study update request." },
        { status: 400 }
      );
    }

    if (parsed.data.website) {
      return NextResponse.json({ ok: true });
    }

    const emailHash = hashEmail(parsed.data.email);
    const entry = {
      emailHash,
      emailEncrypted: encryptText(parsed.data.email),
      createdAt: FieldValue.serverTimestamp(),
      source: parsed.data.source,
      interestTags: parsed.data.interestTags,
      consentForUpdates: true,
      linkedSessionIdEncrypted: encryptText(parsed.data.linkedSessionId ?? null),
      unsubscribeAt: null
    };

    await adminDb().collection("waitlist").doc(emailHash).set(stripUndefinedForFirestore(entry), {
      merge: true
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to subscribe to study updates.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
