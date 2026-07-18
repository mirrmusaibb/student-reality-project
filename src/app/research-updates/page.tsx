import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SectionContainer } from "@/components/ui/section-container";

export const metadata = {
  title: "Research Updates",
  description: "Study status, research questions, and publication approach for The Student Experience."
};

const researchQuestions = [
  "How do pressure, routine instability, sleep, and support gaps relate to burnout?",
  "When does digital use appear to function as coping, avoidance, connection, or study support?",
  "What helps students restart after poor tests, wasted days, backlogs, or emotional fatigue?",
  "Which support systems feel useful, and which feel intrusive, unsafe, or performative?"
];

const publicationStandards = [
  "Report aggregate findings rather than individual stories.",
  "Separate observed associations from causal claims.",
  "Include sample context, known limitations, and questionnaire version history.",
  "Use anonymized open-text themes carefully, without publishing identifying details."
];

export default function ResearchUpdatesPage() {
  return (
    <>
      <SectionContainer size="narrow">
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">
          Research updates
        </p>
        <h1 className="mt-3 text-4xl font-semibold text-text md:text-5xl">
          Toward The Student Experience Report
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted">
          This page records the study direction, publication intent, and the questions guiding
          analysis. The first public report will focus on aggregate patterns, not individual
          evaluation.
        </p>
      </SectionContainer>

      <SectionContainer className="grid gap-10 md:grid-cols-[0.72fr_1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">
            Current focus
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-text">
            The study is still collecting responses.
          </h2>
        </div>
        <div className="space-y-5 text-base leading-8 text-muted">
          <p>
            The current phase is exploratory. The goal is to build enough response depth to identify
            patterns across preparation type, age range, study context, support, emotional burden,
            digital behavior, and recovery after setbacks.
          </p>
          <p>
            The study is deliberately cautious about claims. Internet use, procrastination,
            loneliness, and burnout may reinforce each other in different ways for different
            students.
          </p>
        </div>
      </SectionContainer>

      <SectionContainer className="grid gap-8 md:grid-cols-2">
        <section className="border-t border-border pt-5">
          <h2 className="text-2xl font-semibold text-text">Research questions</h2>
          <ul className="mt-5 space-y-4 leading-7 text-muted">
            {researchQuestions.map((question) => (
              <li key={question}>{question}</li>
            ))}
          </ul>
        </section>
        <section className="border-t border-border pt-5">
          <h2 className="text-2xl font-semibold text-text">Publication standards</h2>
          <ul className="mt-5 space-y-4 leading-7 text-muted">
            {publicationStandards.map((standard) => (
              <li key={standard}>{standard}</li>
            ))}
          </ul>
        </section>
      </SectionContainer>

      <SectionContainer size="narrow">
        <div className="rounded-lg border border-border bg-white p-6 shadow-line">
          <h2 className="text-2xl font-semibold text-text">Read the methodology</h2>
          <p className="mt-4 leading-7 text-muted">
            The methodology page explains who the study is for, what data is collected, how
            responses are interpreted, and what limitations should be kept in mind.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/methodology">
              <Button className="w-full sm:w-auto">Open methodology</Button>
            </Link>
            <Link href="/consent">
              <Button variant="secondary" className="w-full sm:w-auto">
                Participate in the study
              </Button>
            </Link>
          </div>
        </div>
      </SectionContainer>
    </>
  );
}
