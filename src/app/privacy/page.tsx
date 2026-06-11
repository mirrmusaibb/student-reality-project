import { SectionContainer } from "@/components/ui/section-container";

export const metadata = {
  title: "Privacy"
};

export default function PrivacyPage() {
  return (
    <SectionContainer size="narrow">
      <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">Privacy</p>
      <h1 className="mt-3 text-4xl font-semibold text-text">Privacy promise</h1>
      <div className="mt-8 space-y-6 text-base leading-8 text-muted">
        <p>
          The Student Reality Project is anonymous by default. The platform does not require your
          name, phone number, roll number, exact address, school, or coaching center.
        </p>
        <p>
          Research responses are used to understand aggregate student patterns. Optional waitlist
          email is stored separately from questionnaire responses and is never required to submit.
        </p>
        <p>
          Anonymous responses may not be individually deletable unless you keep a recovery key or
          provide enough information to identify your response. Aggregate research may continue to
          include de-identified data.
        </p>
        <p>
          The platform is not therapy, diagnosis, crisis counseling, or a replacement for
          professional help. Sensitive resource interactions are treated with extra care.
        </p>
      </div>
    </SectionContainer>
  );
}
