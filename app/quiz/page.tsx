"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { ProgressBar } from "@/components/progress-bar";
import { QuestionCard } from "@/components/question-card";
import {
  QUIZ_SECTIONS,
  QUESTIONS,
  TOTAL_QUESTIONS,
  type QuizQuestion,
} from "@/data/quiz";
import { ANSWER_STORAGE_KEY, RESULT_STORAGE_KEY } from "@/lib/constants";
import {
  calculateScores,
  type AnswerMap,
  withCareerMetadata,
} from "@/lib/scoring";

const SECTION_MARKERS = new Map<number, (typeof QUIZ_SECTIONS)[number]>(
  QUIZ_SECTIONS.map((section) => [section.startIndex, section])
);

const getInitialAnswers = (): AnswerMap => {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(ANSWER_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as AnswerMap;
  } catch {
    return {};
  }
};

export default function QuizPage() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>(() => getInitialAnswers());
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentQuestion = QUESTIONS[currentIndex];
  const answeredCount = useMemo(
    () => Object.keys(answers).length,
    [answers]
  );

  useEffect(() => {
    window.localStorage.setItem(ANSWER_STORAGE_KEY, JSON.stringify(answers));
  }, [answers]);

  const isLastQuestion = currentIndex === QUESTIONS.length - 1;
  const hasAnsweredCurrent = Boolean(answers[currentQuestion.id]);

  const goToQuestion = (index: number) => {
    setCurrentIndex(Math.min(Math.max(index, 0), QUESTIONS.length - 1));
  };

  const handleSelect = (question: QuizQuestion, optionId: string) => {
    setAnswers((prev) => ({
      ...prev,
      [question.id]: optionId,
    }));
  };

  const handleNext = () => {
    if (isLastQuestion) {
      void handleSubmit();
      return;
    }
    goToQuestion(currentIndex + 1);
  };

  const handleBack = () => {
    goToQuestion(currentIndex - 1);
  };

  const handleSubmit = async () => {
    if (!hasAnsweredCurrent) return;
    setIsSubmitting(true);

    const result = calculateScores(answers);
    const rankedWithMetadata = result.ranked
      .slice(0, 3)
      .map((entry) => withCareerMetadata(entry));

    const payload = {
      createdAt: new Date().toISOString(),
      answers,
      ranked: rankedWithMetadata,
      totals: result.totals,
      answerDetails: result.answers.map(({ question, option }) => ({
        questionId: question.id,
        prompt: question.prompt,
        optionId: option.id,
        optionText: option.text,
        index: question.index,
      })),
    };

    try {
      window.localStorage.setItem(RESULT_STORAGE_KEY, JSON.stringify(payload));
      router.push("/results");
    } finally {
      setIsSubmitting(false);
    }
  };

  const section = SECTION_MARKERS.get(currentIndex);

  return (
    <div className="relative isolate min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.12),_transparent_55%)]" />
      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-10 px-5 py-16 sm:px-8 lg:px-12">
        <header className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/80">
                Question {currentIndex + 1} of {TOTAL_QUESTIONS}
              </p>
              <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">
                Tech Path Finder Assessment
              </h1>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-2 text-sm text-slate-300">
              {answeredCount}/{TOTAL_QUESTIONS} answered
            </div>
          </div>
          <ProgressBar
            current={answeredCount}
            total={TOTAL_QUESTIONS}
            label="Overall progress"
          />
        </header>

        {section ? (
          <section className="rounded-3xl border border-cyan-400/30 bg-cyan-500/10 p-6 shadow-lg shadow-cyan-500/10">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200">
              Section {QUIZ_SECTIONS.indexOf(section) + 1}
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-white">
              {section.label}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-cyan-100/80">
              {section.description}
            </p>
          </section>
        ) : null}

        <QuestionCard
          question={currentQuestion}
          selectedOptionId={answers[currentQuestion.id]}
          onSelect={(option) => handleSelect(currentQuestion, option.id)}
        />

        <nav className="mt-auto flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleBack}
            disabled={currentIndex === 0}
            className="inline-flex items-center justify-center rounded-full border border-slate-700/80 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500 disabled:cursor-not-allowed disabled:border-slate-800 disabled:text-slate-500"
          >
            ← Back
          </button>
          <div className="flex items-center gap-3">
            {isLastQuestion ? (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!hasAnsweredCurrent || isSubmitting}
                className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 disabled:cursor-not-allowed disabled:bg-cyan-500/60"
              >
                {isSubmitting ? "Scoring..." : "View My Results"}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNext}
                disabled={!hasAnsweredCurrent}
                className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 disabled:cursor-not-allowed disabled:bg-cyan-500/60"
              >
                Next →
              </button>
            )}
          </div>
        </nav>
      </main>
    </div>
  );
}

