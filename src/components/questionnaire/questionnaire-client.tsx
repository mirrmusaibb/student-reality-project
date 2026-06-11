"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Bookmark, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LoadingState } from "@/components/ui/loading";
import { Modal } from "@/components/ui/modal";
import { ProgressBar } from "@/components/ui/progress";
import { QuestionCard } from "@/components/questionnaire/question-card";
import { questionnaire } from "@/content/questionnaire";
import { trackEvent } from "@/lib/analytics/events";
import { buildReflection, computeDerivedIndices } from "@/lib/scoring/indices";
import {
  createOrResumeSession,
  saveAnswer,
  saveProgress,
  submitSession
} from "@/lib/services/session-service";
import { nowIso } from "@/lib/utils/device";
import { validateAnswer } from "@/lib/validation/questionnaire";
import { normalizeAnswer, useSurveyStore } from "@/store/survey-store";
import type { AnswerRecord, AnswerValue, Question } from "@/types/questionnaire";

function getProgress(sectionIndex: number, questionIndex: number) {
  const previousQuestions = questionnaire.sections
    .slice(0, sectionIndex)
    .reduce((total, section) => total + section.questions.length, 0);
  const current = previousQuestions + questionIndex + 1;
  const total = questionnaire.sections.reduce((sum, section) => sum + section.questions.length, 0);
  return Math.round((current / total) * 100);
}

function getNextPosition(sectionIndex: number, questionIndex: number) {
  const section = questionnaire.sections[sectionIndex]!;
  if (questionIndex < section.questions.length - 1) {
    return { sectionIndex, questionIndex: questionIndex + 1 };
  }
  return {
    sectionIndex: Math.min(questionnaire.sections.length - 1, sectionIndex + 1),
    questionIndex: 0
  };
}

function getPreviousPosition(sectionIndex: number, questionIndex: number) {
  if (questionIndex > 0) return { sectionIndex, questionIndex: questionIndex - 1 };
  const previousSectionIndex = Math.max(0, sectionIndex - 1);
  const previousSection = questionnaire.sections[previousSectionIndex]!;
  return {
    sectionIndex: previousSectionIndex,
    questionIndex: previousSectionIndex === sectionIndex ? 0 : previousSection.questions.length - 1
  };
}

function questionHasBranch(question: Question, value: AnswerValue) {
  if (!question.branch) return null;
  if (question.branch.equals && value === question.branch.equals) return question.branch.gotoSectionId;
  if (question.branch.includes && Array.isArray(value) && value.includes(question.branch.includes)) {
    return question.branch.gotoSectionId;
  }
  return null;
}

export function QuestionnaireClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const source = searchParams.get("source") ?? undefined;
  const {
    session,
    userId,
    answers,
    currentSectionIndex,
    currentQuestionIndex,
    startedQuestionAt,
    setSession,
    setPosition,
    setAnswer,
    setStartedQuestionAt
  } = useSurveyStore();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pauseOpen, setPauseOpen] = useState(false);

  const section = questionnaire.sections[currentSectionIndex] ?? questionnaire.sections[0]!;
  const question = section.questions[currentQuestionIndex] ?? section.questions[0]!;
  const currentAnswer = answers[question.id]?.value ?? null;
  const progress = getProgress(currentSectionIndex, currentQuestionIndex);
  const completedSections = useMemo(
    () => questionnaire.sections.slice(0, currentSectionIndex).map((item) => item.id),
    [currentSectionIndex]
  );

  useEffect(() => {
    let mounted = true;
    async function init() {
      try {
        const result = await createOrResumeSession(source);
        if (!mounted) return;
        setSession(result.session, result.userId);
        await trackEvent("questionnaire_started", {
          page: "/questionnaire",
          sessionId: result.session?.sessionId,
          anonymousUserId: result.userId ?? undefined,
          eventParams: { questionnaireVersion: questionnaire.versionId }
        });
      } catch (initError) {
        console.warn("[SRP Questionnaire Debug]", {
          stage: "questionnaire:init:error",
          error:
            initError instanceof Error
              ? {
                  name: initError.name,
                  message: initError.message,
                  code: (initError as Error & { code?: string }).code
                }
              : { message: String(initError) }
        });
        setError(initError instanceof Error ? initError.message : "Unable to start the questionnaire.");
      } finally {
        if (mounted) setLoading(false);
      }
    }
    init();
    return () => {
      mounted = false;
    };
  }, [setSession, source]);

  useEffect(() => {
    if (!session || !userId) return;
    trackEvent("question_viewed", {
      page: "/questionnaire",
      sessionId: session.sessionId,
      anonymousUserId: userId,
      sectionId: section.id,
      questionId: question.id
    }).catch(() => undefined);
  }, [question.id, section.id, session, userId]);

  async function persistAnswer(value: AnswerValue, skipped = false) {
    if (!session || !userId) throw new Error("Anonymous session is not ready yet.");
    const normalizedValue = normalizeAnswer(value);
    const record: AnswerRecord = {
      questionId: question.id,
      sectionId: section.id,
      questionVersion: questionnaire.versionId,
      answerType: question.type,
      value,
      normalizedValue,
      skipped,
      answeredAt: nowIso(),
      timeToAnswerMs: Date.now() - startedQuestionAt,
      clientValidationVersion: "v1.0"
    };
    setAnswer(record);
    await saveAnswer(session.sessionId, record);
    await trackEvent(skipped ? "question_skipped" : "question_answered", {
      page: "/questionnaire",
      sessionId: session.sessionId,
      anonymousUserId: userId,
      sectionId: section.id,
      questionId: question.id,
      eventParams: {
        answerType: question.type,
        timeMs: record.timeToAnswerMs
      }
    });
    return record;
  }

  async function moveNext(skip = false) {
    setError(null);
    const validation = validateAnswer(question, currentAnswer, skip);
    if (!validation.success) {
      setError(validation.error);
      return;
    }

    setSaving(true);
    try {
      const savedRecord = await persistAnswer(validation.value, skip);
      const branchTarget = questionHasBranch(question, validation.value);
      const next = branchTarget
        ? {
            sectionIndex: Math.max(
              0,
              questionnaire.sections.findIndex((item) => item.id === branchTarget)
            ),
            questionIndex: 0
          }
        : getNextPosition(currentSectionIndex, currentQuestionIndex);

      const isFinal =
        currentSectionIndex === questionnaire.sections.length - 1 &&
        currentQuestionIndex === section.questions.length - 1;

      if (isFinal) {
        await submit({
          ...answers,
          [savedRecord.questionId]: savedRecord
        });
        return;
      }

      setPosition(next.sectionIndex, next.questionIndex);
      const nextSection = questionnaire.sections[next.sectionIndex]!;
      await saveProgress(session!.sessionId, nextSection.id, completedSections);
      if (next.questionIndex === 0 && next.sectionIndex !== currentSectionIndex && userId) {
        await trackEvent("section_completed", {
          page: "/questionnaire",
          sessionId: session!.sessionId,
          anonymousUserId: userId,
          sectionId: section.id
        });
      }
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Unable to save your answer.");
      if (session && userId) {
        await trackEvent("autosave_failed", {
          page: "/questionnaire",
          sessionId: session.sessionId,
          anonymousUserId: userId,
          sectionId: section.id
        });
      }
    } finally {
      setSaving(false);
    }
  }

  async function submit(answerPayload = answers) {
    if (!session || !userId) return;
    setSubmitting(true);
    try {
      const optimistic = answerPayload;
      const derivedIndices = computeDerivedIndices(optimistic);
      const reflection = buildReflection(derivedIndices);
      const result = await submitSession(session.sessionId, optimistic);
      window.localStorage.setItem(
        "srp.lastReflection",
        JSON.stringify({
          sessionId: session.sessionId,
          derivedIndices: result.derivedIndices,
          reflection,
          submittedAt: nowIso()
        })
      );
      await trackEvent("questionnaire_submitted", {
        page: "/questionnaire",
        sessionId: session.sessionId,
        anonymousUserId: userId,
        eventParams: { completionPercent: result.qualitySignals.completionPercent }
      });
      router.push("/complete");
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to submit right now.");
    } finally {
      setSubmitting(false);
    }
  }

  async function pause() {
    if (session) {
      await saveProgress(session.sessionId, section.id, completedSections).catch(() => undefined);
    }
    setPauseOpen(true);
  }

  if (loading) {
    return (
      <div className="container max-w-3xl py-16">
        <LoadingState label="Starting anonymous session" />
      </div>
    );
  }

  if (!session) {
    return (
      <div className="container max-w-3xl py-16">
        <div className="rounded-lg border border-border bg-white p-6 shadow-line">
          <ShieldAlert className="mb-4 text-warning" aria-hidden="true" />
          <h1 className="text-2xl font-semibold text-text">Firebase configuration is required</h1>
          <p className="mt-3 leading-7 text-muted">
            Add the Firebase environment variables from `.env.example` to begin collecting real
            research responses.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container max-w-3xl py-8 md:py-12">
      <div className="mb-6 rounded-lg border border-border bg-white p-4 shadow-line">
        <div className="mb-3 flex items-center justify-between gap-4 text-sm text-muted">
          <span>
            Section {currentSectionIndex + 1} of {questionnaire.sections.length}: {section.shortTitle}
          </span>
          <span>{saving ? "Saving..." : "Saved on this device"}</span>
        </div>
        <ProgressBar value={progress} />
      </div>

      {currentQuestionIndex === 0 ? (
        <div className="mb-6 rounded-lg border border-border bg-accent-soft p-5">
          <h2 className="text-xl font-semibold text-text">{section.title}</h2>
          <p className="mt-2 leading-7 text-muted">{section.description}</p>
          {section.reassurance ? <p className="mt-3 text-sm text-muted">{section.reassurance}</p> : null}
        </div>
      ) : null}

      <AnimatePresence mode="wait">
        <QuestionCard
          key={question.id}
          question={question}
          value={currentAnswer}
          error={error}
          onChange={(value) => {
            setAnswer({
              questionId: question.id,
              sectionId: section.id,
              questionVersion: questionnaire.versionId,
              answerType: question.type,
              value,
              normalizedValue: normalizeAnswer(value),
              skipped: false,
              answeredAt: nowIso(),
              timeToAnswerMs: Date.now() - startedQuestionAt,
              clientValidationVersion: "v1.0"
            });
          }}
          onFocusText={() => {
            if (session && userId) {
              trackEvent("text_field_focused", {
                page: "/questionnaire",
                sessionId: session.sessionId,
                anonymousUserId: userId,
                sectionId: section.id,
                questionId: question.id
              }).catch(() => undefined);
            }
          }}
        />
      </AnimatePresence>

      <div className="sticky bottom-0 mt-6 border-t border-border bg-bg/90 py-4 backdrop-blur md:static md:border-0 md:bg-transparent md:py-0">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-2">
            <Button
              variant="secondary"
              onClick={() => {
                const previous = getPreviousPosition(currentSectionIndex, currentQuestionIndex);
                setPosition(previous.sectionIndex, previous.questionIndex);
                setStartedQuestionAt(Date.now());
              }}
              disabled={currentSectionIndex === 0 && currentQuestionIndex === 0}
            >
              <ArrowLeft size={18} aria-hidden="true" /> Back
            </Button>
            <Button variant="ghost" onClick={pause}>
              <Bookmark size={18} aria-hidden="true" /> Pause
            </Button>
          </div>
          <div className="flex gap-2">
            {question.skippable ? (
              <Button variant="ghost" onClick={() => moveNext(true)} disabled={saving || submitting}>
                Skip
              </Button>
            ) : null}
            <Button onClick={() => moveNext(false)} disabled={saving || submitting}>
              {submitting ? "Submitting..." : "Next"}
              <ArrowRight size={18} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>

      <Modal open={pauseOpen} title="Progress saved" onClose={() => setPauseOpen(false)}>
        <p className="leading-7 text-muted">
          Your answers are saved on this device and in your anonymous session. You can close this
          tab and return later on the same browser.
        </p>
        <div className="mt-5 flex gap-3">
          <Button onClick={() => setPauseOpen(false)}>Continue</Button>
          <Link href="/">
            <Button variant="secondary">Leave for now</Button>
          </Link>
        </div>
      </Modal>
    </div>
  );
}
