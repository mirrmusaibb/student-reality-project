"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { CheckboxOption } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { joinWaitlist } from "@/lib/services/waitlist-client";
import { waitlistSchema, type WaitlistFormValues } from "@/lib/validation/waitlist";
import type { WaitlistInterest } from "@/types/waitlist";

const interests: { label: string; value: WaitlistInterest; description: string }[] = [
  {
    label: "Research updates",
    value: "research_updates",
    description: "Aggregate findings and methodology updates."
  },
  {
    label: "Response summaries",
    value: "personal_reflection",
    description: "Future non-diagnostic ways to understand your own submitted answers."
  },
  {
    label: "Student support research",
    value: "support_circles",
    description: "Future research on what safe peer support should and should not look like."
  },
  {
    label: "Recovery after setbacks",
    value: "productivity_recovery",
    description: "Future research updates about restarting after bad days, backlogs, and digital overuse."
  }
];

export function WaitlistForm({
  source,
  linkedSessionId
}: {
  source: string;
  linkedSessionId?: string | null;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [selected, setSelected] = useState<WaitlistInterest[]>(["research_updates"]);
  const { showToast } = useToast();
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting }
  } = useForm<WaitlistFormValues>({
    resolver: zodResolver(waitlistSchema),
    defaultValues: {
      email: "",
      source,
      interestTags: ["research_updates"],
      linkedSessionId,
      website: ""
    }
  });

  async function onSubmit(values: WaitlistFormValues) {
    await joinWaitlist(values);
    setSubmitted(true);
    showToast("You are subscribed to study updates. Email is stored separately.", "success");
  }

  if (submitted) {
    return (
      <div className="rounded-lg border border-border bg-white p-6 shadow-line">
        <h2 className="text-2xl font-semibold text-text">You are subscribed to study updates</h2>
        <p className="mt-3 leading-7 text-muted">
          Updates will be occasional, research-focused, and easy to unsubscribe from.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-lg border border-border bg-white p-6 shadow-line"
    >
      <h2 className="text-2xl font-semibold text-text">Receive study updates</h2>
      <p className="mt-3 leading-7 text-muted">
        Optional. Your email is stored separately from your questionnaire response.
      </p>
      <input className="hidden" tabIndex={-1} autoComplete="off" {...register("website")} />
      <input type="hidden" {...register("source")} />
      <input type="hidden" {...register("linkedSessionId")} />
      <div className="mt-5">
        <label className="mb-2 block text-sm font-semibold text-text" htmlFor="email">
          Email
        </label>
        <Input id="email" type="email" autoComplete="email" {...register("email")} />
        {errors.email ? <p className="mt-2 text-sm text-danger">{errors.email.message}</p> : null}
      </div>
      <div className="mt-5 grid gap-3">
        {interests.map((interest) => (
          <CheckboxOption
            key={interest.value}
            label={interest.label}
            description={interest.description}
            checked={selected.includes(interest.value)}
            onChange={(checked) => {
              const next = checked
                ? [...selected, interest.value]
                : selected.filter((item) => item !== interest.value);
              setSelected(next);
              setValue("interestTags", next, { shouldValidate: true });
            }}
          />
        ))}
        {errors.interestTags ? (
          <p className="text-sm text-danger">{errors.interestTags.message}</p>
        ) : null}
      </div>
      <Button type="submit" className="mt-6 w-full" disabled={isSubmitting}>
        {isSubmitting ? "Saving..." : "Receive study updates"}
      </Button>
    </form>
  );
}
