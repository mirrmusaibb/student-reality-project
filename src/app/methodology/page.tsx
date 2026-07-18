import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SectionContainer } from "@/components/ui/section-container";

export const metadata = {
  title: "Methodology",
  description:
    "How The Student Experience collects, protects, and interprets anonymous student research responses."
};

const studyScope = [
  "Students preparing for competitive examinations",
  "University students navigating academic pressure",
  "Students who want to describe stress, support, digital behavior, motivation, and recovery in their own words"
];

const dataPractices = [
  "The questionnaire does not require name, phone number, roll number, exact address, school, or coaching center.",
  "Optional email for study updates is stored separately from questionnaire responses.",
  "Responses are analyzed in aggregate to identify patterns, themes, and limitations.",
  "Open-text answers may be reviewed for themes after removing direct identifying details where possible."
];

const limitations = [
  "Participation is voluntary, so the sample may overrepresent students who are willing to reflect on these topics.",
  "The study can identify associations, but it cannot prove that one factor causes another.",
  "Findings should be interpreted as research signals, not as clinical conclusions or individual diagnoses.",
  "Question wording and analysis methods may improve over time; versioning is used to preserve context."
];

export default function MethodologyPage() {
  return (
    <>
      <SectionContainer size="narrow">
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">
          Methodology
        </p>
        <h1 className="mt-3 text-4xl font-semibold text-text md:text-5xl">
          How the study works
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted">
          The Student Experience is designed to collect anonymous, research-oriented responses
          about student life beyond marks, ranks, and outcomes. The purpose is to understand
          patterns across students, not to evaluate any individual participant.
        </p>
      </SectionContainer>

      <SectionContainer className="grid gap-10 md:grid-cols-[0.72fr_1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">
            Research purpose
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-text">
            The study investigates, rather than assumes.
          </h2>
        </div>
        <div className="space-y-5 text-base leading-8 text-muted">
          <p>
            A central question is whether difficult digital patterns are sometimes symptoms of
            pressure, loneliness, fatigue, low control, or emotional burden rather than the original
            cause of student difficulty.
          </p>
          <p>
            The questionnaire is structured to compare multiple explanations: academic pressure,
            support gaps, routine instability, sleep disruption, fear of failure, motivation,
            internet use, and recovery after setbacks.
          </p>
        </div>
      </SectionContainer>

      <SectionContainer className="grid gap-8 md:grid-cols-3">
        <section className="border-t border-border pt-5">
          <h2 className="text-xl font-semibold text-text">Who can participate</h2>
          <ul className="mt-4 space-y-3 leading-7 text-muted">
            {studyScope.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section className="border-t border-border pt-5">
          <h2 className="text-xl font-semibold text-text">How data is handled</h2>
          <ul className="mt-4 space-y-3 leading-7 text-muted">
            {dataPractices.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section className="border-t border-border pt-5">
          <h2 className="text-xl font-semibold text-text">Known limitations</h2>
          <ul className="mt-4 space-y-3 leading-7 text-muted">
            {limitations.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </SectionContainer>

      <SectionContainer size="narrow">
        <div className="rounded-lg border border-border bg-white p-6 shadow-line">
          <h2 className="text-2xl font-semibold text-text">Publication approach</h2>
          <p className="mt-4 leading-7 text-muted">
            The planned public output is The Student Experience Report: an aggregate summary of
            observed patterns, open-text themes, sample context, and limitations. The report should
            make clear what the data can and cannot support.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/consent">
              <Button className="w-full sm:w-auto">Participate in the study</Button>
            </Link>
            <Link href="/privacy">
              <Button variant="secondary" className="w-full sm:w-auto">
                Read privacy details
              </Button>
            </Link>
          </div>
        </div>
      </SectionContainer>
    </>
  );
}
