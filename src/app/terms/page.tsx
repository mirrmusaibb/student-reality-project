import { SectionContainer } from "@/components/ui/section-container";

export const metadata = {
  title: "Terms"
};

export default function TermsPage() {
  return (
    <SectionContainer size="narrow">
      <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">Terms</p>
      <h1 className="mt-3 text-4xl font-semibold text-text">Terms of use</h1>
      <div className="mt-8 space-y-6 text-base leading-8 text-muted">
        <p>
          By using this platform, you agree to participate voluntarily and understand that this is
          a research experience, not a clinical service.
        </p>
        <p>
          You may skip questions, stop anytime, or choose not to join the waitlist. Do not submit
          another person&apos;s private information.
        </p>
        <p>
          The platform may update questionnaire wording, consent versions, and analysis methods
          over time. Research outputs should be interpreted as aggregate insights, not individual
          diagnoses.
        </p>
      </div>
    </SectionContainer>
  );
}
