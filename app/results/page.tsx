"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { ANSWER_STORAGE_KEY, RESULT_STORAGE_KEY } from "@/lib/constants";
import { formatScoreLabel, type AnswerMap } from "@/lib/scoring";
import type { CareerPath, CareerPathKey } from "@/data/quiz";

interface StoredRankedPath {
  key: CareerPathKey;
  score: number;
  percentage: number;
  insights: string[];
  path: CareerPath;
}

interface AnswerDetailSummary {
  questionId: string;
  prompt: string;
  optionId: string;
  optionText: string;
  index: number;
}

interface StoredResult {
  createdAt: string;
  answers: AnswerMap;
  ranked: StoredRankedPath[];
  totals: Record<CareerPathKey, number>;
  answerDetails: AnswerDetailSummary[];
}

const formatDate = (value: string) => {
  const date = new Date(value);
  return date.toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
};

export default function ResultsPage() {
  const router = useRouter();
  const [result, setResult] = useState<StoredResult | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const raw = window.localStorage.getItem(RESULT_STORAGE_KEY);
    if (!raw) {
      router.replace("/quiz");
      return;
    }

    try {
      const parsed = JSON.parse(raw) as StoredResult;
      setResult(parsed);
    } catch {
      router.replace("/quiz");
    } finally {
      setIsLoading(false);
    }
  }, [router]);

  const primary = useMemo(
    () => result?.ranked[0],
    [result?.ranked]
  );

  const secondaryMatches = useMemo(
    () => (result ? result.ranked.slice(1, 3) : []),
    [result]
  );

  const handleRetake = () => {
    window.localStorage.removeItem(ANSWER_STORAGE_KEY);
    window.localStorage.removeItem(RESULT_STORAGE_KEY);
    router.push("/quiz");
  };

  if (isLoading || !primary || !result) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-200">
        <p className="text-lg">Loading your personalized results...</p>
      </div>
    );
  }

  return (
    <div className="relative isolate min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.12),_transparent_55%)]" />
      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-12 px-5 py-16 sm:px-8 lg:px-12">
        <header className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/80">
                Your Top Tech Matches
              </p>
              <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
                You’re perfectly aligned with {primary.path.name}
              </h1>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 px-4 py-3 text-xs uppercase tracking-[0.3em] text-slate-300">
              Generated {formatDate(result.createdAt)}
            </div>
          </div>
          <p className="max-w-3xl text-lg text-slate-300">
            Thanks for taking the Tech Path Finder assessment! Based on your answers,
            here’s how your personality, instincts, and motivations map to modern
            tech careers.
          </p>
        </header>

        <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <article className="space-y-8 rounded-3xl border border-cyan-400/30 bg-cyan-500/10 p-8 shadow-xl shadow-cyan-400/10 backdrop-blur">
            <div className="flex items-start gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-cyan-500/20 text-3xl">
                {primary.path.icon}
              </div>
              <div className="space-y-2">
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">
                  #1 Match
                </p>
                <h2 className="text-3xl font-semibold text-white">
                  {primary.path.name}
                </h2>
                <div className="inline-flex items-center rounded-full border border-cyan-400/40 bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-100/80">
                  {formatScoreLabel(primary.score)}
                </div>
                <p className="text-slate-100/90">{primary.path.description}</p>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">
                  Why this matches you
                </h3>
                <p className="text-sm text-cyan-100/90">
                  {primary.path.whyItMatches}
                </p>
                <ul className="space-y-2 text-sm text-cyan-50/90">
                  {primary.insights.map((insight) => (
                    <li key={insight} className="flex gap-2">
                      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-cyan-300" />
                      <span>{insight}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">
                  A day in the life
                </h3>
                <p className="text-sm text-cyan-100/90">
                  {primary.path.dayInLife}
                </p>
                <div className="rounded-2xl border border-cyan-400/20 bg-slate-900/70 p-4 text-sm text-cyan-100/80">
                  <p className="font-semibold text-white">Key skills to grow</p>
                  <ul className="mt-2 space-y-1 text-cyan-50/90">
                    {primary.path.keySkills.map((skill) => (
                      <li key={skill} className="flex gap-2">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-3xl border border-cyan-400/30 bg-slate-950/60 p-6">
                <h3 className="text-lg font-semibold text-white">
                  5-step learning roadmap
                </h3>
                <ol className="mt-3 space-y-3 text-sm text-cyan-100/90">
                  {primary.path.learningRoadmap.map((step, index) => (
                    <li key={step} className="flex gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-cyan-400/40 text-xs font-semibold text-cyan-200">
                        {index + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="space-y-4 rounded-3xl border border-cyan-400/30 bg-slate-950/60 p-6">
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    First project to try
                  </h3>
                  <p className="mt-2 text-sm text-cyan-100/90">
                    {primary.path.firstProject}
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    Salary range
                  </h3>
                  <p className="mt-2 text-sm text-cyan-100/90">
                    {primary.path.salaryRange}
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    Job market outlook
                  </h3>
                  <p className="mt-2 text-sm text-cyan-100/90">
                    {primary.path.jobOutlook}
                  </p>
                </div>
              </div>
            </div>
          </article>

          <aside className="space-y-6 rounded-3xl border border-slate-800/70 bg-slate-950/80 p-8 backdrop-blur">
            <h3 className="text-lg font-semibold text-white">
              Your top 3 matches at a glance
            </h3>
            <div className="space-y-4">
              {result.ranked.slice(0, 3).map((match, index) => (
                <div
                  key={match.key}
                  className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-semibold text-slate-300">
                      #{index + 1}
                    </span>
                    <span className="text-2xl">{match.path.icon}</span>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {match.path.name}
                      </p>
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                        {Math.max(match.score, 0)} pts · {match.percentage}%
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-slate-300">
                    {match.path.description}
                  </p>
                </div>
              ))}
            </div>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full border border-slate-700/80 px-5 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-500"
            >
              Explore other paths →
            </Link>
          </aside>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-semibold text-white">
            Other strong matches
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {secondaryMatches.map((match) => (
              <article
                key={match.key}
                className="space-y-4 rounded-3xl border border-slate-800/70 bg-slate-950/80 p-6"
              >
                <div className="flex items-start gap-4">
                  <span className="text-3xl">{match.path.icon}</span>
                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {match.path.name}
                    </h3>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                      {match.score} pts · {match.percentage}%
                    </p>
                  </div>
                </div>
                <p className="text-sm text-slate-300">
                  {match.path.description}
                </p>
                <div>
                  <p className="text-sm font-semibold text-white">
                    Why it resonates
                  </p>
                  <p className="mt-1 text-sm text-slate-300">
                    {match.insights[0] ?? match.path.whyItMatches}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Key skills</p>
                  <ul className="mt-2 flex flex-wrap gap-2 text-xs text-slate-300">
                    {match.path.keySkills.slice(0, 4).map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-slate-700/80 px-3 py-1"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-6 rounded-3xl border border-slate-800 bg-slate-950/80 p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold text-white">
              Your answer snapshot
            </h2>
            <button
              type="button"
              onClick={handleRetake}
              className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
            >
              Retake Quiz
            </button>
          </div>
          <p className="text-sm text-slate-300">
            These responses shaped your personalized recommendations.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {result.answerDetails
              .slice()
              .sort((a, b) => a.index - b.index)
              .map((answer) => (
                <div
                  key={answer.questionId}
                  className="rounded-2xl border border-slate-800/70 bg-slate-900/70 p-4"
                >
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                    Question {answer.index + 1}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-white">
                    {answer.prompt}
                  </p>
                  <p className="mt-3 text-sm text-cyan-200">
                    You chose: {answer.optionText}
                  </p>
                </div>
              ))}
          </div>
        </section>
      </main>
    </div>
  );
}

