import { SectionContainer } from "@/components/ui/section-container";
import { siteConfig } from "@/content/site";

export const metadata = {
  title: "Privacy",
  description: "How The Student Experience handles anonymous research responses and study updates."
};

const privacySections = [
  {
    title: "What the study does not require",
    body: "The questionnaire does not require your name, phone number, roll number, exact address, school, coaching center, parent contact details, or marks. You may skip questions that feel too personal."
  },
  {
    title: "What the study collects",
    body: "The study collects questionnaire answers, anonymous session identifiers, consent and questionnaire versions, basic device/source metadata, completion timing, and optional open-text responses."
  },
  {
    title: "How responses are used",
    body: "Responses are used to understand aggregate patterns in student experience. Findings may inform public reports, research summaries, future study design, and non-clinical support ideas."
  },
  {
    title: "Study updates are separate",
    body: "If you choose to receive study updates, your email is stored separately from your questionnaire response. Providing an email is optional and is not required to participate."
  },
  {
    title: "Deletion limits",
    body: "Because participation is anonymous by design, an individual response may not be identifiable for deletion unless enough information is available to locate it. Aggregate findings may continue to include de-identified data."
  },
  {
    title: "Not a clinical service",
    body: "The Student Experience is not therapy, diagnosis, crisis counseling, or a replacement for professional care. Resource links are provided for safety and support, but the study does not monitor participants as a care provider."
  }
];

export default function PrivacyPage() {
  return (
    <>
      <SectionContainer size="narrow">
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">Privacy</p>
        <h1 className="mt-3 text-4xl font-semibold text-text md:text-5xl">
          How your information is handled
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted">
          The Student Experience is designed for anonymous participation. The privacy model is
          intentionally conservative: collect only what is needed for research, separate contact
          information from responses, and avoid identity fields that are not necessary.
        </p>
      </SectionContainer>

      <SectionContainer className="grid gap-5 md:grid-cols-2">
        {privacySections.map((section) => (
          <section key={section.title} className="border-t border-border pt-5">
            <h2 className="text-xl font-semibold text-text">{section.title}</h2>
            <p className="mt-3 leading-7 text-muted">{section.body}</p>
          </section>
        ))}
      </SectionContainer>

      <SectionContainer size="narrow">
        <div className="rounded-lg border border-border bg-white p-6 shadow-line">
          <h2 className="text-2xl font-semibold text-text">Contact</h2>
          <p className="mt-3 leading-7 text-muted">
            Questions about the study or data handling can be sent to{" "}
            <a className="font-semibold text-accent" href={`mailto:${siteConfig.supportEmail}`}>
              {siteConfig.supportEmail}
            </a>
            .
          </p>
        </div>
      </SectionContainer>
    </>
  );
}
