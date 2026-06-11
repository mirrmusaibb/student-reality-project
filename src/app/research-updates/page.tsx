import Link from "next/link";
import { SectionContainer } from "@/components/ui/section-container";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Research Updates"
};

export default function ResearchUpdatesPage() {
  return (
    <SectionContainer>
      <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">Research</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold text-text">
        What the project is designed to learn
      </h1>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {[
          "Whether internet overuse is a symptom, coping behavior, or separate risk.",
          "How loneliness, pressure, shame, and low control interact with avoidance.",
          "What support students want after bad days, poor tests, and phone relapse."
        ].map((item) => (
          <div key={item} className="rounded-lg border border-border bg-white p-5 leading-7 text-muted shadow-line">
            {item}
          </div>
        ))}
      </div>
      <section id="repair-plan" className="mt-10 rounded-lg border border-border bg-white p-6 shadow-line">
        <h2 className="text-2xl font-semibold text-text">A 10-minute repair plan</h2>
        <ol className="mt-5 list-decimal space-y-3 pl-5 leading-7 text-muted">
          <li>Name what happened without insulting yourself.</li>
          <li>Choose one tiny next action that takes less than 10 minutes.</li>
          <li>Decide what will make restarting easier tomorrow.</li>
        </ol>
      </section>
      <Link href="/consent" className="mt-8 inline-flex">
        <Button>Contribute your response</Button>
      </Link>
    </SectionContainer>
  );
}
