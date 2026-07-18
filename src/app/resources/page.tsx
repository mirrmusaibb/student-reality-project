import { SectionContainer } from "@/components/ui/section-container";
import { resourceGroups } from "@/content/resources";

export const metadata = {
  title: "Resources"
};

export default function ResourcesPage() {
  return (
    <SectionContainer>
      <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">Resources</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold text-text">
        Support resources if this feels heavy
      </h1>
      <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">
        The Student Experience is not an emergency service. These links are here so participation
        never leaves someone alone with something difficult.
      </p>
      <div className="mt-10 grid gap-5">
        {resourceGroups.map((group) => (
          <section key={group.title} className="rounded-lg border border-border bg-white p-6 shadow-line">
            <h2 className="text-xl font-semibold text-text">{group.title}</h2>
            <p className="mt-3 leading-7 text-muted">{group.description}</p>
            <div className="mt-5 grid gap-3">
              {group.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="rounded-md border border-border bg-surface-subtle p-4 transition hover:border-accent/40"
                >
                  <span className="block font-semibold text-text">{link.label}</span>
                  <span className="mt-1 block text-sm text-muted">{link.note}</span>
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>
    </SectionContainer>
  );
}
