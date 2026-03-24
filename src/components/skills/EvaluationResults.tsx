import type { Dictionary } from "@/dictionaries";
import type { EvaluationCheck } from "@/lib/types";

interface EvaluationResultsProps {
  dictionary: Dictionary;
  checks: EvaluationCheck[];
  scoreTotal: number;
}

const STATUS_CONFIG = {
  pass: {
    icon: (
      <svg className="h-5 w-5 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    ),
    className: "text-success",
  },
  warn: {
    icon: (
      <svg className="h-5 w-5 text-warning" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
      </svg>
    ),
    className: "text-warning",
  },
  fail: {
    icon: (
      <svg className="h-5 w-5 text-danger" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      </svg>
    ),
    className: "text-danger",
  },
};

export function EvaluationResults({
  dictionary,
  checks,
  scoreTotal,
}: EvaluationResultsProps) {
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border p-4">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-semibold text-text">{dictionary.evaluate_page.eval_checks}</h3>
          <div className="flex items-center gap-1.5">
            <span className="text-sm text-text-secondary">{dictionary.evaluate_page.overall_score}:</span>
            <span className="text-lg font-bold text-primary tabular-nums">{scoreTotal}</span>
          </div>
        </div>
        <div className="space-y-2">
          {checks.map((check, i) => {
            const config = STATUS_CONFIG[check.status];
            return (
              <div
                key={i}
                className="flex items-start gap-3 rounded-lg border border-border px-4 py-3"
              >
                <div className="mt-0.5 shrink-0">{config.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-text">{check.name}</span>
                    <span className={`text-xs font-semibold ${config.className}`}>
                      {dictionary.status[check.status]}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-text-secondary">{check.message}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
