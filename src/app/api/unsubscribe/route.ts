import { NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { z } from "zod";
import { adminDb } from "@/lib/firebase/admin";
import { hashEmail } from "@/lib/security/crypto";
import { getRequestKey, rateLimit } from "@/lib/security/rate-limit";
import { stripUndefinedForFirestore } from "@/lib/utils/firestore";

const unsubscribeSchema = z.object({
  email: z.string().email()
});

export async function POST(request: Request) {
  try {
    const limit = rateLimit(getRequestKey(request, "unsubscribe"), 6, 60_000);
    if (!limit.allowed) {
      return NextResponse.json({ ok: false, error: "Please wait before trying again." }, { status: 429 });
    }

    const body = await request.json();
    const parsed = unsubscribeSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: "Enter a valid email address." }, { status: 400 });
    }

    const emailHash = hashEmail(parsed.data.email);
    await adminDb().collection("waitlist").doc(emailHash).set(
      stripUndefinedForFirestore({
        emailHash,
        unsubscribeAt: FieldValue.serverTimestamp()
      }),
      { merge: true }
    );
    return NextResponse.json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to unsubscribe.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
