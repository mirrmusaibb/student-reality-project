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
  if (!app || !siteKey) return null;
  appCheckInstance = initializeAppCheck(app, {
    provider: new ReCaptchaEnterpriseProvider(siteKey),
    isTokenAutoRefreshEnabled: true
  });
  return appCheckInstance;
}

export async function ensureAnonymousUser(): Promise<User | null> {
  const auth = getFirebaseAuth();
  if (!auth) return null;
  if (auth.currentUser) return auth.currentUser;
  const credential = await signInAnonymously(auth);
  return credential.user;
}
