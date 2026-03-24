import { getRiskLabel } from "@/lib/constants";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { RiskLevel } from "@/lib/types";

const RISK_CONFIG: Record<RiskLevel, { className: string }> = {
  safe: { className: "bg-risk-safe/10 text-risk-safe border-risk-safe/20" },
  medium: { className: "bg-risk-medium/10 text-risk-medium border-risk-medium/20" },
  high: { className: "bg-risk-high/10 text-risk-high border-risk-high/20" },
};

interface RiskBadgeProps {
  locale: Locale;
  level: RiskLevel;
}

export function RiskBadge({ locale, level }: RiskBadgeProps) {
  const config = RISK_CONFIG[level];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium",
        config.className
      )}
    >
      {getRiskLabel(locale, level)}
    </span>
  );
}
