import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionContainer } from "@/components/ui/section-container";
import { consentVersion } from "@/content/consent";

export const metadata = {
  title: "Consent"
};

export default function ConsentPage() {
  return (
    <SectionContainer size="narrow">
      <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">
        {consentVersion.versionId}
      </p>
      <h1 className="mt-3 text-4xl font-semibold text-text">{consentVersion.title}</h1>
      <p className="mt-5 text-lg leading-8 text-muted">{consentVersion.summary}</p>

      <div className="mt-8 rounded-lg border border-border bg-white p-6 shadow-line">
        <h2 className="text-xl font-semibold text-text">Before you continue</h2>
        <div className="mt-5 grid gap-3">
          {consentVersion.commitments.map((item) => (
            <div key={item} className="flex gap-3 text-sm leading-6 text-muted">
              <CheckCircle2 className="mt-0.5 shrink-0 text-accent" size={18} aria-hidden="true" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-border bg-white p-5 shadow-line">
          <h2 className="font-semibold text-text">Data collected</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {consentVersion.dataCollected.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-lg border border-border bg-white p-5 shadow-line">
          <h2 className="font-semibold text-text">Data not collected</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {consentVersion.dataNotCollected.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/questionnaire">
          <Button className="w-full sm:w-auto">
            I understand and want to continue <ArrowRight size={18} aria-hidden="true" />
          </Button>
        </Link>
        <Link href="/">
          <Button variant="secondary" className="w-full sm:w-auto">
            Exit
          </Button>
        </Link>
      </div>
    </SectionContainer>
  );
}
