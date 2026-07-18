import { SectionContainer } from "@/components/ui/section-container";

export const metadata = {
  title: "Terms",
  description: "Participation terms for The Student Experience research study."
};

const terms = [
  {
    title: "Voluntary participation",
    body: "Participation is voluntary. You may stop at any time, skip questions, or leave without submitting a response."
  },
  {
    title: "Research, not care",
    body: "The Student Experience is a research study. It is not therapy, diagnosis, crisis counseling, medical advice, or a replacement for professional care."
  },
  {
    title: "Respect for privacy",
    body: "Please do not submit another person’s private information. The study is designed to understand your own student experience without requiring identifying details."
  },
  {
    title: "Use of responses",
    body: "Submitted responses may be analyzed in aggregate, reviewed for themes, and used to produce research summaries or public reports. Findings should be interpreted as aggregate insights, not individual conclusions."
  },
  {
    title: "Changes over time",
    body: "Question wording, consent language, privacy details, and analysis methods may be updated as the study improves. Versioning helps preserve the context of submitted responses."
  },
  {
    title: "Study updates",
    body: "Receiving study updates is optional. If you provide an email, it is handled separately from questionnaire responses and can be unsubscribed from."
  }
];

export default function TermsPage() {
  return (
    <>
      <SectionContainer size="narrow">
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">Terms</p>
        <h1 className="mt-3 text-4xl font-semibold text-text md:text-5xl">
          Terms of participation
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted">
          These terms describe the boundaries of The Student Experience. They are written to be
          clear rather than legalistic.
        </p>
      </SectionContainer>

      <SectionContainer className="grid gap-5 md:grid-cols-2">
        {terms.map((item) => (
          <section key={item.title} className="border-t border-border pt-5">
            <h2 className="text-xl font-semibold text-text">{item.title}</h2>
            <p className="mt-3 leading-7 text-muted">{item.body}</p>
          </section>
        ))}
      </SectionContainer>
    </>
  );
}
