"use client";

import { motion } from "framer-motion";
import { CheckboxOption } from "@/components/ui/checkbox";
import { RadioGroup } from "@/components/ui/radio-group";
import { ScaleSlider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/input";
import type { AnswerValue, Question } from "@/types/questionnaire";

export function QuestionCard({
  question,
  value,
  error,
  onChange,
  onFocusText
}: {
  question: Question;
  value: AnswerValue;
  error?: string | null;
  onChange: (value: AnswerValue) => void;
  onFocusText?: () => void;
}) {
  return (
    <motion.article
      key={question.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
      className="rounded-lg border border-border bg-white p-5 shadow-line md:p-7"
    >
      <div className="mb-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-accent">
          {question.id}
        </p>
        <h1 className="text-2xl font-semibold leading-tight text-text md:text-3xl">
          {question.prompt}
        </h1>
        {question.helperText ? <p className="mt-3 text-sm text-muted">{question.helperText}</p> : null}
      </div>

      {question.type === "single_select" && question.options ? (
        <RadioGroup
          name={question.id}
          options={question.options}
          value={typeof value === "string" ? value : undefined}
          onChange={onChange}
        />
      ) : null}

      {question.type === "multi_select" || question.type === "rank" ? (
        <div className="grid gap-3">
          {question.options?.map((option) => {
            const current = Array.isArray(value) ? value.map(String) : [];
            const checked = current.includes(option.value);
            return (
              <CheckboxOption
                key={option.value}
                label={option.label}
                description={option.description}
                checked={checked}
                onChange={(nextChecked) => {
                  const next = nextChecked
                    ? [...current, option.value]
                    : current.filter((item) => item !== option.value);
                  onChange(question.type === "rank" ? next.slice(0, 3) : next);
                }}
              />
            );
          })}
          {question.type === "rank" ? (
            <p className="text-sm text-muted">Choose up to three. Your first choices appear first.</p>
          ) : null}
        </div>
      ) : null}

      {question.type === "scale" && question.scale ? (
        <ScaleSlider
          scale={question.scale}
          value={typeof value === "number" ? value : undefined}
          onChange={onChange}
        />
      ) : null}

      {question.type === "text" ? (
        <Textarea
          value={typeof value === "string" ? value : ""}
          maxLength={question.maxLength}
          placeholder={question.placeholder}
          onFocus={onFocusText}
          onChange={(event) => onChange(event.target.value)}
          aria-describedby={`${question.id}-help`}
        />
      ) : null}

      {question.sensitive ? (
        <p id={`${question.id}-help`} className="mt-4 rounded-md bg-accent-soft p-3 text-sm text-muted">
          You can skip this. The platform is not an emergency service, and resources are always available.
        </p>
      ) : null}

      {error ? <p className="mt-4 text-sm font-medium text-danger">{error}</p> : null}
    </motion.article>
  );
}
