"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { SectionContainer } from "@/components/ui/section-container";

export default function ErrorPage({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <SectionContainer size="narrow">
      <div className="rounded-lg border border-border bg-white p-6 shadow-line">
        <h1 className="text-3xl font-semibold text-text">Something did not load cleanly</h1>
        <p className="mt-3 leading-7 text-muted">
          Your privacy is still protected. Try again, and if the issue continues, return later.
        </p>
        <Button className="mt-5" onClick={reset}>
          Try again
        </Button>
      </div>
    </SectionContainer>
  );
}
