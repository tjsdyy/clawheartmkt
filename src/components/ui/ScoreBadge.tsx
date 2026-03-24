import { cn } from "@/lib/utils";

interface ScoreBadgeProps {
  score: number;
  size?: "sm" | "md";
}

export function ScoreBadge({ score, size = "md" }: ScoreBadgeProps) {
  const color =
    score >= 85 ? "text-score-high" : score >= 70 ? "text-score-mid" : "text-score-low";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 font-semibold tabular-nums",
        color,
        size === "sm" ? "text-xs" : "text-sm"
      )}
    >
      <svg className={cn("shrink-0", size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5")} viewBox="0 0 24 24" fill="currentColor">
        <path d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
      {score}
    </span>
  );
}
