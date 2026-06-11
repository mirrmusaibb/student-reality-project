export function getDeviceType(userAgent?: string): "mobile" | "desktop" | "tablet" | "unknown" {
  if (!userAgent) return "unknown";
  const lower = userAgent.toLowerCase();
  if (lower.includes("ipad") || lower.includes("tablet")) return "tablet";
  if (lower.includes("mobi") || lower.includes("android")) return "mobile";
  return "desktop";
}

export function nowIso() {
  return new Date().toISOString();
}

export function createLocalId(prefix: string) {
  const random =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : Math.random().toString(36).slice(2);
  return `${prefix}_${random}`;
}
