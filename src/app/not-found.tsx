import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SectionContainer } from "@/components/ui/section-container";

export default function NotFound() {
  return (
    <SectionContainer size="narrow">
      <div className="rounded-lg border border-border bg-white p-6 shadow-line">
        <h1 className="text-3xl font-semibold text-text">This page does not exist</h1>
        <p className="mt-3 leading-7 text-muted">
          The research experience is still available from the homepage.
        </p>
        <Link href="/" className="mt-5 inline-flex">
          <Button>Go home</Button>
        </Link>
      </div>
    </SectionContainer>
  );
}
