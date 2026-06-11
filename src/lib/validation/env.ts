import { z } from "zod";

export const publicFirebaseEnvSchema = z.object({
  apiKey: z.string().min(1).optional(),
  authDomain: z.string().min(1).optional(),
  projectId: z.string().min(1).optional(),
  storageBucket: z.string().min(1).optional(),
  messagingSenderId: z.string().min(1).optional(),
  appId: z.string().min(1).optional(),
  measurementId: z.string().min(1).optional()
});

const publicFirebaseEnvNames = [
  "NEXT_PUBLIC_FIREBASE_API_KEY",
  "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN",
  "NEXT_PUBLIC_FIREBASE_PROJECT_ID",
  "NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET",
  "NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID",
  "NEXT_PUBLIC_FIREBASE_APP_ID",
  "NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID",
  "NEXT_PUBLIC_FIREBASE_APP_CHECK_SITE_KEY"
] as const;

const requiredPublicFirebaseEnvNames = [
  "NEXT_PUBLIC_FIREBASE_API_KEY",
  "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN",
  "NEXT_PUBLIC_FIREBASE_PROJECT_ID",
  "NEXT_PUBLIC_FIREBASE_APP_ID"
] as const;

type PublicFirebaseEnvName = (typeof publicFirebaseEnvNames)[number];
type RawPublicFirebaseEnv = Record<PublicFirebaseEnvName, string | undefined>;

let firebaseEnvDebugLogged = false;

function logFirebaseEnvDebug(rawEnv: RawPublicFirebaseEnv) {
  if (firebaseEnvDebugLogged || typeof window === "undefined") return;
  firebaseEnvDebugLogged = true;

  const detected = Object.fromEntries(
    publicFirebaseEnvNames.map((name) => [name, Boolean(rawEnv[name])])
  );
  const undefinedVariables = publicFirebaseEnvNames.filter((name) => rawEnv[name] === undefined);
  const emptyVariables = publicFirebaseEnvNames.filter((name) => rawEnv[name] === "");
  const requiredMissing = requiredPublicFirebaseEnvNames.filter((name) => !rawEnv[name]);

  console.warn("[SRP Firebase Env Debug]", {
    detected,
    undefinedVariables,
    emptyVariables,
    requiredMissing,
    hasRequiredPublicConfig: requiredMissing.length === 0,
    note: "Temporary diagnostic log; values are intentionally omitted."
  });
}

export function getPublicFirebaseEnv() {
  const rawEnv: RawPublicFirebaseEnv = {
    NEXT_PUBLIC_FIREBASE_API_KEY: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    NEXT_PUBLIC_FIREBASE_PROJECT_ID: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    NEXT_PUBLIC_FIREBASE_APP_ID: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
    NEXT_PUBLIC_FIREBASE_APP_CHECK_SITE_KEY: process.env.NEXT_PUBLIC_FIREBASE_APP_CHECK_SITE_KEY
  };

  logFirebaseEnvDebug(rawEnv);

  return publicFirebaseEnvSchema.parse({
    apiKey: rawEnv.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: rawEnv.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: rawEnv.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: rawEnv.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: rawEnv.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: rawEnv.NEXT_PUBLIC_FIREBASE_APP_ID,
    measurementId: rawEnv.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID
  });
}

export function hasFirebasePublicConfig() {
  const env = getPublicFirebaseEnv();
  return Boolean(env.apiKey && env.authDomain && env.projectId && env.appId);
}

export const serverEnvSchema = z.object({
  FIREBASE_PROJECT_ID: z.string().min(1),
  FIREBASE_CLIENT_EMAIL: z.string().email(),
  FIREBASE_PRIVATE_KEY: z.string().min(1),
  WAITLIST_ENCRYPTION_KEY: z.string().min(32)
});
