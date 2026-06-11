"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Transition } from "framer-motion";
import { ArrowRight, BarChart3, HeartHandshake, LockKeyhole, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionContainer } from "@/components/ui/section-container";
import { faqItems, researchStats, trustPromises } from "@/content/site";
import { trackEvent } from "@/lib/analytics/events";

const premiumEase: Transition["ease"] = [0.2, 0.8, 0.2, 1];

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.35, ease: premiumEase }
};

export function LandingPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-bg">
        <div className="absolute inset-0 opacity-70">
          <div className="absolute left-1/2 top-0 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-accent-soft blur-3xl" />
        </div>
        <SectionContainer
          size="wide"
          className="relative grid min-h-[calc(100vh-4rem)] items-center gap-12 md:grid-cols-[1fr_0.82fr]"
        >
          <motion.div {...fadeUp} className="max-w-3xl">
            <p className="mb-4 inline-flex rounded-full border border-border bg-white px-3 py-1 text-sm font-medium text-muted shadow-line">
              Confidential student research, anonymous by default
            </p>
            <h1 className="text-5xl font-semibold leading-[1.04] text-text md:text-7xl">
              What students carry is often invisible.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted md:text-xl">
              A calm research experience built to understand pressure, loneliness, burnout,
              distraction, guilt, motivation, and recovery after setbacks.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/consent" onClick={() => trackEvent("start_clicked", { page: "/" })}>
                <Button className="w-full sm:w-auto">
                  Start the reflection <ArrowRight size={18} aria-hidden="true" />
                </Button>
              </Link>
              <Link href="/privacy">
                <Button variant="secondary" className="w-full sm:w-auto">
                  Read privacy promise
                </Button>
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {trustPromises.map((promise) => (
                <span
                  key={promise}
                  className="rounded-full border border-border bg-white px-3 py-1 text-sm text-muted"
                >
                  {promise}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: premiumEase }}
            className="relative"
            aria-label="Research experience preview"
          >
            <div className="rounded-lg border border-border bg-white p-4 shadow-soft md:p-5">
              <div className="mb-4 flex items-center justify-between border-b border-border pb-4">
                <span className="text-sm font-semibold text-text">Guided reflection</span>
                <span className="text-sm text-muted">Section 4 of 10</span>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                    Loneliness and Support
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold leading-tight text-text">
                    Is there someone who knows the real version of what you are going through?
                  </h2>
                </div>
                {["Yes", "Partly", "No", "Not sure"].map((answer, index) => (
                  <motion.div
                    key={answer}
                    animate={{ opacity: [0.72, 1, 0.72] }}
                    transition={{ duration: 3, repeat: Infinity, delay: index * 0.2 }}
                    className="rounded-md border border-border bg-surface-subtle px-4 py-3 text-sm text-muted"
                  >
                    {answer}
                  </motion.div>
                ))}
                <div className="rounded-md bg-accent-soft p-4 text-sm leading-6 text-muted">
                  Saved. You can pause anytime.
                </div>
              </div>
            </div>
          </motion.div>
        </SectionContainer>
      </section>

      <SectionContainer className="grid gap-6 md:grid-cols-4">
        {researchStats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-lg border border-border bg-white p-5 shadow-line"
          >
            <p className="text-sm text-muted">{stat.label}</p>
            <p className="mt-2 text-xl font-semibold text-text">{stat.value}</p>
          </div>
        ))}
      </SectionContainer>

      <SectionContainer className="grid gap-10 md:grid-cols-[0.72fr_1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">Mission</p>
          <h2 className="mt-3 text-3xl font-semibold text-text md:text-4xl">
            Research before intervention.
          </h2>
        </div>
        <div className="space-y-5 text-lg leading-8 text-muted">
          <p>
            The project studies the hidden emotional reality behind preparation: the pressure, the
            avoidance, the phone relapse, the loneliness, the shame after failure, and the quiet
            effort to restart.
          </p>
          <p>
            The research does not assume internet overuse is the root cause. It investigates whether
            it is a symptom, coping behavior, reinforcing loop, or separate risk for different
            students.
          </p>
        </div>
      </SectionContainer>

      <SectionContainer className="grid gap-4 md:grid-cols-3">
        {[
          {
            icon: LockKeyhole,
            title: "Privacy first",
            copy: "No mandatory identity fields. Waitlist email is separate from research responses."
          },
          {
            icon: HeartHandshake,
            title: "Human, not clinical",
            copy: "The experience avoids diagnosis and shame. It asks what happens, what hurts, and what helps."
          },
          {
            icon: BarChart3,
            title: "Research-grade data",
            copy: "Every answer is tied to questionnaire versioning, quality signals, and future aggregate analysis."
          }
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-lg border border-border bg-white p-6 shadow-line"
          >
            <item.icon className="mb-5 text-accent" aria-hidden="true" />
            <h3 className="text-xl font-semibold text-text">{item.title}</h3>
            <p className="mt-3 leading-7 text-muted">{item.copy}</p>
          </div>
        ))}
      </SectionContainer>

      <SectionContainer className="rounded-none bg-white">
        <div className="mx-auto max-w-3xl text-center">
          <Sparkles className="mx-auto mb-4 text-accent" aria-hidden="true" />
          <h2 className="text-3xl font-semibold text-text md:text-4xl">
            The goal is not to keep students on the platform.
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted">
            The goal is to help students feel accurately understood, contribute safely to research,
            and shape future support systems that respect dignity and privacy.
          </p>
          <Link href="/consent" className="mt-8 inline-flex">
            <Button>
              Begin anonymously <ArrowRight size={18} aria-hidden="true" />
            </Button>
          </Link>
        </div>
      </SectionContainer>

      <SectionContainer>
        <div className="mb-8 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">FAQ</p>
          <h2 className="mt-3 text-3xl font-semibold text-text">Questions before you begin</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {faqItems.map((item) => (
            <details
              key={item.question}
              className="rounded-lg border border-border bg-white p-5 shadow-line"
            >
              <summary className="cursor-pointer text-base font-semibold text-text">
                {item.question}
              </summary>
              <p className="mt-3 leading-7 text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </SectionContainer>
    </>
  );
}
