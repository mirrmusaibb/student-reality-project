import "server-only";

import crypto from "node:crypto";

const algorithm = "aes-256-gcm";

function getKey() {
  const raw = process.env.WAITLIST_ENCRYPTION_KEY;
  if (!raw || raw.length < 32) {
    throw new Error("WAITLIST_ENCRYPTION_KEY must be at least 32 characters.");
  }
  return crypto.createHash("sha256").update(raw).digest();
}

export function hashEmail(email: string) {
  return crypto.createHash("sha256").update(email.trim().toLowerCase()).digest("hex");
}

export function encryptText(value: string | null | undefined) {
  if (!value) return null;
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv(algorithm, getKey(), iv);
  const encrypted = Buffer.concat([cipher.update(value, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${iv.toString("base64")}.${tag.toString("base64")}.${encrypted.toString("base64")}`;
}
