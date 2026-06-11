"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { collection, getDocs, limit, query } from "firebase/firestore";
import { motion } from "framer-motion";
import { CheckCircle2, Share2 } from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Button } from "@/components/ui/button";
import { LoadingState } from "@/components/ui/loading";
import { SectionContainer } from "@/components/ui/section-container";
import { WaitlistForm } from "@/components/results/waitlist-form";
import { getFirebaseDb } from "@/lib/firebase/client";
import { buildReflection } from "@/lib/scoring/indices";
import type { DerivedIndices } from "@/types/questionnaire";

type StoredReflection = {
  sessionId: string;
  derivedIndices: DerivedIndices;
  reflection: ReturnType<typeof buildReflection>;
  submittedAt: string;
};

export function ResultsPage() {
  const [stored, setStored] = useState<StoredReflection | null>(null);
  const [contributionCount, setContributionCount] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      const raw = window.localStorage.getItem("srp.lastReflection");
      if (cancelled) return;
      if (raw) {
        try {
          setStored(JSON.parse(raw) as StoredReflection);
        } catch {
          setStored(null);
        }
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    async function loadStats() {
      const db = getFirebaseDb();
      if (!db) {
        setContributionCount(0);
        return;
      }
      const snapshot = await getDocs(query(collection(db, "public_contributions"), limit(1000)));
      setContributionCount(snapshot.size);
    }
    loadStats().catch(() => setContributionCount(0));
  }, []);

  const chartData = useMemo(() => {
    if (!stored) return [];
    return [
      { name: "Pressure", value: Math.round(stored.derivedIndices.pressureLoad * 100) },
      { name: "Burden", value: Math.round(stored.derivedIndices.emotionalBurden * 100) },
      { name: "Support", value: Math.round(stored.derivedIndices.supportGap * 100) },
      { name: "Digital", value: Math.round(stored.derivedIndices.digitalDysregulation * 100) },
      { name: "Recovery", value: Math.round(stored.derivedIndices.burnoutRisk * 100) }
    ];
  }, [stored]);

  if (!stored) {
    return (
      <SectionContainer size="narrow">
        <LoadingState label="Looking for your reflection" />
        <div className="mt-6 rounded-lg border border-border bg-white p-6 shadow-line">
          <h1 className="text-2xl font-semibold text-text">No recent submission found</h1>
          <p className="mt-3 leading-7 text-muted">
            If you completed the reflection on another device, your anonymous results are not
            available here. You can still contribute a new response.
          </p>
          <Link href="/consent" className="mt-5 inline-flex">
            <Button>Start again</Button>
          </Link>
        </div>
      </SectionContainer>
    );
  }

  return (
    <>
      <SectionContainer size="narrow">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-lg border border-border bg-white p-6 shadow-soft md:p-8"
        >
          <CheckCircle2 className="mb-5 text-success" size={34} aria-hidden="true" />
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">
            Response submitted
          </p>
          <h1 className="mt-3 text-4xl font-semibold text-text">
            Thank you for answering honestly.
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted">
            Your response helps make the hidden parts of student life visible. This reflection is
            not a diagnosis. It is a gentle summary of patterns your answers may point toward.
          </p>
        </motion.div>
      </SectionContainer>

      <SectionContainer className="grid gap-6 md:grid-cols-[1fr_0.8fr]">
        <div className="space-y-4">
          {stored.reflection.map((theme) => (
            <div
              key={theme.key}
              className="rounded-lg border border-border bg-white p-5 shadow-line"
            >
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-xl font-semibold text-text">{theme.label}</h2>
                <span className="rounded-full bg-accent-soft px-3 py-1 text-sm font-medium text-accent">
                  {theme.level}
                </span>
              </div>
              <p className="mt-3 leading-7 text-muted">{theme.copy}</p>
            </div>
          ))}
        </div>
        <div className="rounded-lg border border-border bg-white p-5 shadow-line">
          <h2 className="text-xl font-semibold text-text">Research signal map</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Shown as non-clinical research signals, not scores about your worth or future.
          </p>
          <div className="mt-6 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" tickLine={false} axisLine={false} fontSize={12} />
                <YAxis hide domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="value" radius={[6, 6, 0, 0]} fill="#2D7D78" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </SectionContainer>

      <SectionContainer className="grid gap-6 md:grid-cols-2">
        <div className="rounded-lg border border-border bg-white p-6 shadow-line">
          <h2 className="text-2xl font-semibold text-text">Your contribution matters</h2>
          <p className="mt-4 leading-7 text-muted">
            {contributionCount === null
              ? "Loading live contribution count..."
              : `${contributionCount + 1} anonymous contribution${contributionCount + 1 === 1 ? "" : "s"} are now shaping the research dataset.`}
          </p>
          <Button
            variant="secondary"
            className="mt-5"
            onClick={() => {
              const text =
                "I added my voice to The Student Reality Project, a confidential research project for students.";
              if (navigator.share) {
                navigator.share({
                  title: "The Student Reality Project",
                  text,
                  url: window.location.origin
                });
              } else {
                navigator.clipboard.writeText(`${text} ${window.location.origin}`);
              }
            }}
          >
            <Share2 size={18} aria-hidden="true" /> Share safely
          </Button>
        </div>
        <div className="rounded-lg border border-border bg-accent-soft p-6">
          <h2 className="text-2xl font-semibold text-text">If this felt heavy</h2>
          <p className="mt-4 leading-7 text-muted">
            Step away from the screen, breathe, drink water, and consider telling one safe person
            what you are carrying. Resources are available if you need support.
          </p>
          <Link href="/resources" className="mt-5 inline-flex">
            <Button variant="secondary">Open resources</Button>
          </Link>
        </div>
      </SectionContainer>

      <SectionContainer size="narrow">
        <WaitlistForm source="completion_page" linkedSessionId={stored.sessionId} />
      </SectionContainer>
    </>
  );
}
