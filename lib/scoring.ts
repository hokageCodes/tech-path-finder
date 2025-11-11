import {
  CAREER_ORDER,
  CAREER_PATH_MAP,
  type CareerPathKey,
  QUESTIONS,
  type QuizOption,
  type QuizQuestion,
} from "@/data/quiz";

export type AnswerMap = Partial<Record<string, string>>;

export interface AnswerDetail {
  question: QuizQuestion;
  option: QuizOption;
}

export interface RankedPath {
  key: CareerPathKey;
  score: number;
  percentage: number;
  insights: string[];
}

export interface QuizResult {
  answers: AnswerDetail[];
  totals: Record<CareerPathKey, number>;
  ranked: RankedPath[];
}

const MAX_POINTS_PER_QUESTION = 3;
const MAX_SCORE = QUESTIONS.length * MAX_POINTS_PER_QUESTION;

const OPTION_LOOKUP = QUESTIONS.reduce<Record<string, AnswerDetail>>(
  (acc, question) => {
    question.options.forEach((option) => {
      acc[option.id] = { question, option };
    });
    return acc;
  },
  {}
);

export const getAnswerDetail = (optionId: string): AnswerDetail | undefined =>
  OPTION_LOOKUP[optionId];

export const calculateScores = (answers: AnswerMap): QuizResult => {
  const totals = CAREER_ORDER.reduce<Record<CareerPathKey, number>>(
    (acc, key) => {
      acc[key] = 0;
      return acc;
    },
    {} as Record<CareerPathKey, number>
  );

  const insightAggregation = CAREER_ORDER.reduce<
    Record<CareerPathKey, string[]>
  >((acc, key) => {
    acc[key] = [];
    return acc;
  }, {} as Record<CareerPathKey, string[]>);

  const answersInOrder = QUESTIONS.map((question) => {
    const optionId = answers[question.id];
    if (!optionId) {
      return undefined;
    }

    const detail = OPTION_LOOKUP[optionId];
    if (!detail) {
      return undefined;
    }

    Object.entries(detail.option.scores).forEach(([key, points]) => {
      const typedKey = key as CareerPathKey;
      totals[typedKey] += points ?? 0;

      const insight = detail.option.insights?.[typedKey];
      if (insight) {
        insightAggregation[typedKey].push(insight);
      }
    });

    return detail;
  }).filter((value): value is AnswerDetail => Boolean(value));

  const ranked = CAREER_ORDER.map((key) => ({
    key,
    score: totals[key],
    percentage: Math.round((totals[key] / MAX_SCORE) * 100),
    insights: insightAggregation[key].slice(0, 3),
  })).sort((a, b) => {
      if (b.score === a.score) {
        return CAREER_ORDER.indexOf(a.key) - CAREER_ORDER.indexOf(b.key);
      }
      return b.score - a.score;
    });

  return {
    answers: answersInOrder,
    totals,
    ranked,
  };
};

export const formatScoreLabel = (score: number): string => {
  if (score <= 0) {
    return "Just getting started";
  }
  if (score <= 6) {
    return "Emerging fit";
  }
  if (score <= 12) {
    return "Strong alignment";
  }
  return "Natural fit";
};

export const summarizeTopInsights = (
  ranked: RankedPath,
  fallback: string
): string[] => {
  const snippets = ranked.insights.slice(0, 3);
  if (snippets.length === 0) {
    return [fallback];
  }
  return snippets;
};

export const withCareerMetadata = (ranked: RankedPath) => ({
  ...ranked,
  path: CAREER_PATH_MAP[ranked.key],
});

