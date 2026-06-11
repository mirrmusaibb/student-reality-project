"use client";

import { initializeApp, getApp, getApps, type FirebaseApp } from "firebase/app";
import { getAnalytics, isSupported, type Analytics } from "firebase/analytics";
import {
  initializeAppCheck,
  ReCaptchaEnterpriseProvider,
  type AppCheck
} from "firebase/app-check";
import { getAuth, signInAnonymously, type Auth, type User } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";
import { getPublicFirebaseEnv, hasFirebasePublicConfig } from "@/lib/validation/env";

let analyticsPromise: Promise<Analytics | null> | null = null;
let appCheckInstance: AppCheck | null = null;

function logFirebaseClientDiagnostic(stage: string, details: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  console.warn("[SRP Firebase Client Debug]", {
    stage,
    ...details
  });
}

export function getFirebaseApp(): FirebaseApp | null {
  if (!hasFirebasePublicConfig()) return null;
  if (getApps().length) return getApp();
  const config = getPublicFirebaseEnv();
  return initializeApp(config);
}

export function getFirebaseAuth(): Auth | null {
  const app = getFirebaseApp();
  return app ? getAuth(app) : null;
}

export function getFirebaseDb(): Firestore | null {
  const app = getFirebaseApp();
  return app ? getFirestore(app) : null;
}

export function getFirebaseAnalytics(): Promise<Analytics | null> {
  if (analyticsPromise) return analyticsPromise;
  analyticsPromise = (async () => {
    const app = getFirebaseApp();
    if (!app) return null;
    const supported = await isSupported();
    return supported ? getAnalytics(app) : null;
  })();
  return analyticsPromise;
}

export function initializeFirebaseAppCheck() {
  if (typeof window === "undefined" || appCheckInstance) return appCheckInstance;
  const app = getFirebaseApp();
  const siteKey = process.env.NEXT_PUBLIC_FIREBASE_APP_CHECK_SITE_KEY;
  logFirebaseClientDiagnostic("app-check:init:start", {
    hasApp: Boolean(app),
    hasSiteKey: Boolean(siteKey),
    existingInstance: Boolean(appCheckInstance)
  });
  if (!app || !siteKey) {
    logFirebaseClientDiagnostic("app-check:init:skipped", {
      reason: !app && !siteKey ? "missing_app_and_site_key" : !app ? "missing_app" : "missing_site_key"
    });
    return null;
  }
  try {
    appCheckInstance = initializeAppCheck(app, {
      provider: new ReCaptchaEnterpriseProvider(siteKey),
      isTokenAutoRefreshEnabled: true
    });
    logFirebaseClientDiagnostic("app-check:init:success", {
      hasInstance: Boolean(appCheckInstance)
    });
    return appCheckInstance;
  } catch (appCheckError) {
    logFirebaseClientDiagnostic("app-check:init:error", {
      error:
        appCheckError instanceof Error
          ? {
              name: appCheckError.name,
              message: appCheckError.message,
              code: (appCheckError as Error & { code?: string }).code
            }
          : { message: String(appCheckError) }
    });
    throw appCheckError;
  }
}

export async function ensureAnonymousUser(): Promise<User | null> {
  const auth = getFirebaseAuth();
  if (!auth) return null;
  if (auth.currentUser) return auth.currentUser;
  const credential = await signInAnonymously(auth);
  return credential.user;
}
