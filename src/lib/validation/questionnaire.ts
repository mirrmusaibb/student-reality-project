import { z } from "zod";
import type { AnswerValue, Question } from "@/types/questionnaire";

export function validateAnswer(question: Question, value: AnswerValue, skipped = false) {
  if (skipped) return { success: true as const, value: null };

  if (question.required && (value === null || value === "" || (Array.isArray(value) && value.length === 0))) {
    return { success: false as const, error: "This question is required to continue." };
  }

  if (question.type === "text") {
    const result = z
      .string()
      .max(question.maxLength ?? 1200, "Please keep this answer a little shorter.")
      .optional()
      .safeParse(value ?? "");
    return result.success
      ? { success: true as const, value: result.data ?? "" }
      : { success: false as const, error: result.error.issues[0]?.message ?? "Invalid answer." };
  }

  if (question.type === "multi_select" || question.type === "rank") {
    const result = z.array(z.string()).max(8).safeParse(value);
    return result.success
      ? { success: true as const, value: result.data }
      : { success: false as const, error: "Choose one or more listed options." };
  }

  if (question.type === "scale") {
    const min = question.scale?.min ?? 1;
    const max = question.scale?.max ?? 5;
    const result = z.number().min(min).max(max).safeParse(value);
    return result.success
      ? { success: true as const, value: result.data }
      : { success: false as const, error: "Choose a value on the scale." };
  }

  const result = z.string().min(1).max(120).safeParse(value);
  return result.success
    ? { success: true as const, value: result.data }
    : { success: false as const, error: "Choose one option to continue." };
}
