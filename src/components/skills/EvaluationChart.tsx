import { getScoreDetailLabel } from "@/lib/constants";
import type { Locale } from "@/lib/i18n";
import type { ScoreDetail } from "@/lib/types";

interface EvaluationChartProps {
  locale: Locale;
  scores: ScoreDetail;
}

const DIMENSIONS: (keyof ScoreDetail)[] = [
  "safety",
  "executability",
  "completeness",
  "maintainability",
  "cost",
];

function barColor(score: number) {
  if (score >= 85) return "bg-score-high";
  if (score >= 70) return "bg-score-mid";
  return "bg-score-low";
}

export function EvaluationChart({ locale, scores }: EvaluationChartProps) {
  return (
    <div className="space-y-3">
      {DIMENSIONS.map((key) => {
        const value = scores[key];
        return (
          <div key={key} className="flex items-center gap-3">
            <span className="w-28 shrink-0 text-sm text-text-secondary">
              {getScoreDetailLabel(locale, key)}
            </span>
            <div className="flex-1 h-2 rounded-full bg-bg-tertiary overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${barColor(value)}`}
                style={{ width: `${value}%` }}
              />
            </div>
            <span className="w-8 text-right text-sm font-medium tabular-nums text-text">
              {value}
            </span>
          </div>
        );
      })}
    </div>
  );
}
