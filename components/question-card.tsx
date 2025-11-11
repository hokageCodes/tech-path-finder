import type { QuizOption, QuizQuestion } from "@/data/quiz";

interface QuestionCardProps {
  question: QuizQuestion;
  selectedOptionId?: string;
  onSelect: (option: QuizOption) => void;
}

export function QuestionCard({
  question,
  selectedOptionId,
  onSelect,
}: QuestionCardProps) {
  return (
    <div className="space-y-6 rounded-3xl border border-slate-800/80 bg-slate-900/70 p-8 shadow-xl shadow-black/20 backdrop-blur">
      <div className="space-y-2">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-300/80">
          Question {question.index + 1}
        </p>
        <h3 className="text-xl font-semibold text-white lg:text-2xl">
          {question.prompt}
        </h3>
      </div>
      <fieldset className="space-y-3">
        {question.options.map((option) => {
          const isSelected = option.id === selectedOptionId;
          return (
            <label
              key={option.id}
              className={`relative block cursor-pointer rounded-2xl border px-4 py-4 transition focus-within:ring-2 focus-within:ring-cyan-400/60 ${
                isSelected
                  ? "border-cyan-400/70 bg-cyan-500/10"
                  : "border-slate-800/80 bg-slate-900/80 hover:border-slate-700"
              }`}
            >
              <div className="flex items-start gap-3">
                <input
                  type="radio"
                  name={question.id}
                  value={option.id}
                  checked={isSelected}
                  onChange={() => onSelect(option)}
                  className="mt-1 h-4 w-4 cursor-pointer accent-cyan-400"
                  aria-labelledby={`${option.id}-label`}
                />
                <div className="space-y-1.5">
                  <div
                    id={`${option.id}-label`}
                    className="flex items-center gap-2 text-base font-medium text-white"
                  >
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-cyan-300/40 text-sm text-cyan-200">
                      {option.label}
                    </span>
                    <span>{option.text}</span>
                  </div>
                </div>
              </div>
            </label>
          );
        })}
      </fieldset>
    </div>
  );
}

