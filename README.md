# The Student Reality Project

A production-oriented, research-first platform for understanding the hidden emotional reality of students preparing for competitive examinations.

This is not therapy, diagnosis, crisis counseling, or a replacement for professional help. It is an anonymous-by-default research and insight platform.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Firebase Auth, Firestore, Analytics, App Check
- React Hook Form
- Zod
- Zustand
- Recharts
- Vercel

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env.local
```

3. Fill Firebase and server values in `.env.local`.

4. Start development:

```bash
npm run dev
```

## Required Environment Variables

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=
NEXT_PUBLIC_FIREBASE_APP_CHECK_SITE_KEY=
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
WAITLIST_ENCRYPTION_KEY=
NEXT_PUBLIC_SITE_URL=
```

`WAITLIST_ENCRYPTION_KEY` must be at least 32 characters.

## Firebase Setup

1. Create a Firebase project.
2. Enable Firestore.
3. Enable Firebase Authentication:
   - Anonymous auth for participants.
   - Email/password for admins.
4. Enable Firebase Analytics.
5. Configure Firebase App Check with reCAPTCHA Enterprise for web.
6. Deploy rules and indexes:

```bash
firebase deploy --only firestore:rules,firestore:indexes
```

## Admin Access

Admin dashboard access requires Firebase Authentication plus custom claims. Supported claims:

- `owner`
- `researcher`
- `analyst`
- `exporter`
- `safetyReviewer`
- `viewer`

The dashboard reads aggregate-first data, masks identity by default, and exports CSV without raw answer text.

## Data Model

Primary collections:

- `questionnaire_versions`
- `response_sessions`
- `response_sessions/{sessionId}/answers`
- `analytics_events`
- `waitlist`
- `daily_aggregates`
- `research_exports`
- `theme_codes`
- `text_analysis_jobs`
- `admin_users`
- `audit_logs`
- `safety_events`
- `public_contributions`

Waitlist email is hashed and encrypted through the server route and stored separately from research responses.

## Deployment

Deploy to Vercel:

1. Import the repository.
2. Add all environment variables.
3. Set build command to `npm run build`.
4. Set output framework to Next.js.
5. Deploy.

## Validation

Run:

```bash
npm run typecheck
npm run lint
npm run build
```

## Safety Principles

- Never optimize for addiction.
- Never rank students by distress.
- Never present reflection as diagnosis.
- Never share individual data with institutions.
- Keep sensitive data minimal, separated, and auditable.
