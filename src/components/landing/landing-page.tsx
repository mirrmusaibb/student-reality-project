"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Transition } from "framer-motion";
import { ArrowRight, FileText, LockKeyhole, Microscope } from "lucide-react";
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

const studyDomains = [
  "Academic pressure",
  "Burnout and fatigue",
  "Loneliness and support",
  "Digital coping patterns",
  "Motivation and consistency",
  "Recovery after setbacks"
];

const participationSteps = [
  {
    title: "Read the consent note",
    copy: "Before beginning, you will see what the study asks, what it does not collect, and how your response may be used."
  },
  {
    title: "Answer at your own pace",
    copy: "The questionnaire takes about 10-14 minutes. You can skip sensitive questions and pause without losing progress."
  },
  {
    title: "Receive a brief summary",
    copy: "After submission, you will see a non-diagnostic contribution summary and how your response supports the research."
  }
];

export function LandingPage() {
  return (
    <>
      <section className="border-b border-border bg-bg">
        <SectionContainer
          size="wide"
          className="grid min-h-[calc(100vh-4rem)] items-center gap-12 py-20 md:grid-cols-[1fr_0.72fr]"
        >
          <motion.div {...fadeUp} className="max-w-4xl">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.14em] text-accent">
              Anonymous student research
            </p>
            <h1 className="text-5xl font-semibold leading-[1.04] text-text md:text-7xl">
              Understanding life behind academic achievement.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted md:text-xl">
              The Student Experience studies how students live through academic pressure, digital
              distraction, loneliness, support, motivation, and recovery beyond grades and ranks.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/consent" onClick={() => trackEvent("start_clicked", { page: "/" })}>
                <Button className="w-full sm:w-auto">
                  Participate in the study <ArrowRight size={18} aria-hidden="true" />
                </Button>
              </Link>
              <Link href="/methodology">
                <Button variant="secondary" className="w-full sm:w-auto">
                  Read the methodology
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

          <motion.aside
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: premiumEase }}
            className="rounded-lg border border-border bg-white p-6 shadow-line"
            aria-label="Study overview"
          >
            <div className="flex items-center gap-3 border-b border-border pb-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-accent-soft text-accent">
                <Microscope size={20} aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-text">Study overview</p>
                <p className="text-sm text-muted">The Student Experience Report</p>
              </div>
            </div>
            <dl className="mt-6 grid gap-5">
              {researchStats.map((stat) => (
                <div key={stat.label} className="grid grid-cols-[0.9fr_1fr] gap-4">
                  <dt className="text-sm text-muted">{stat.label}</dt>
                  <dd className="text-sm font-semibold text-text">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </motion.aside>
        </SectionContainer>
      </section>

      <SectionContainer className="grid gap-10 md:grid-cols-[0.72fr_1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">
            Study purpose
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-text md:text-4xl">
            A research-first view of student life.
          </h2>
        </div>
        <div className="space-y-5 text-lg leading-8 text-muted">
          <p>
            The study examines the conditions around academic effort: pressure, routines, sleep,
            emotional load, support systems, digital behavior, setbacks, and the ability to restart.
          </p>
          <p>
            It does not assume that internet use is the root cause of student difficulty. It
            investigates whether digital behavior is a coping mechanism, a habit loop, a source of
            connection, a study tool, or a separate risk depending on the student.
          </p>
        </div>
      </SectionContainer>

      <SectionContainer>
        <div className="mb-8 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">
            Participation
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-text">
            What participation involves
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {participationSteps.map((step, index) => (
            <article key={step.title} className="border-t border-border pt-5">
              <p className="text-sm font-semibold text-accent">0{index + 1}</p>
              <h3 className="mt-3 text-xl font-semibold text-text">{step.title}</h3>
              <p className="mt-3 leading-7 text-muted">{step.copy}</p>
            </article>
          ))}
        </div>
      </SectionContainer>

      <SectionContainer className="grid gap-8 md:grid-cols-[1fr_1fr]">
        <section className="rounded-lg border border-border bg-white p-6 shadow-line">
          <LockKeyhole className="mb-5 text-accent" aria-hidden="true" />
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">
            Data handling
          </p>
          <h2 className="mt-3 text-2xl font-semibold text-text">Anonymous by design.</h2>
          <p className="mt-4 leading-7 text-muted">
            The study does not require your name, phone number, roll number, exact address, school,
            or coaching center. Optional email for study updates is stored separately from
            questionnaire responses.
          </p>
          <Link href="/privacy" className="mt-5 inline-flex text-sm font-semibold text-accent">
            How data is handled
          </Link>
        </section>
        <section className="rounded-lg border border-border bg-white p-6 shadow-line">
          <FileText className="mb-5 text-accent" aria-hidden="true" />
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">
            Future reports
          </p>
          <h2 className="mt-3 text-2xl font-semibold text-text">
            Toward The Student Experience Report.
          </h2>
          <p className="mt-4 leading-7 text-muted">
            Findings are intended to be published as aggregate insights, with attention to
            limitations, sample context, and the difference between correlation and causation.
          </p>
          <Link
            href="/research-updates"
            className="mt-5 inline-flex text-sm font-semibold text-accent"
          >
            View research updates
          </Link>
        </section>
      </SectionContainer>

      <SectionContainer>
        <div className="mb-8 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">
            Research domains
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-text">
            What the study asks about
          </h2>
        </div>
        <div className="grid gap-x-10 gap-y-4 md:grid-cols-2">
          {studyDomains.map((domain) => (
            <div key={domain} className="border-t border-border py-4 text-lg font-medium text-text">
              {domain}
            </div>
          ))}
        </div>
      </SectionContainer>

      <SectionContainer>
        <div className="mb-8 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">FAQ</p>
          <h2 className="mt-3 text-3xl font-semibold text-text">Before you participate</h2>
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
