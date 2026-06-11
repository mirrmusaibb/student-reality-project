"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SectionContainer } from "@/components/ui/section-container";
import { unsubscribeWaitlist } from "@/lib/services/waitlist-client";

export default function UnsubscribePage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  return (
    <SectionContainer size="narrow">
      <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">Unsubscribe</p>
      <h1 className="mt-3 text-4xl font-semibold text-text">Leave research updates</h1>
      <form
        className="mt-8 rounded-lg border border-border bg-white p-6 shadow-line"
        onSubmit={async (event) => {
          event.preventDefault();
          setLoading(true);
          setMessage(null);
          try {
            await unsubscribeWaitlist(email);
            setMessage("You have been unsubscribed from future waitlist updates.");
          } catch (error) {
            setMessage(error instanceof Error ? error.message : "Unable to unsubscribe.");
          } finally {
            setLoading(false);
          }
        }}
      >
        <label htmlFor="unsubscribe-email" className="mb-2 block text-sm font-semibold text-text">
          Email
        </label>
        <Input
          id="unsubscribe-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
        <Button type="submit" className="mt-5" disabled={loading}>
          {loading ? "Updating..." : "Unsubscribe"}
        </Button>
        {message ? <p className="mt-4 text-sm text-muted">{message}</p> : null}
      </form>
    </SectionContainer>
  );
}
