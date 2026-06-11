import { z } from "zod";

export const waitlistSchema = z.object({
  email: z.string().email("Enter a valid email address."),
  source: z.string().min(1).max(80),
  interestTags: z
    .array(
      z.enum([
        "research_updates",
        "personal_reflection",
        "support_circles",
        "mentor_access",
        "productivity_recovery",
        "student_community"
      ])
    )
    .min(1, "Choose at least one update type.")
    .max(6),
  linkedSessionId: z.string().max(120).nullable().optional(),
  website: z.string().max(0).optional()
});

export type WaitlistFormValues = z.infer<typeof waitlistSchema>;
