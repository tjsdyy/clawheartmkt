import Link from "next/link";
import type { Skill } from "@/lib/types";
import { ScoreBadge } from "@/components/ui/ScoreBadge";
import { RiskBadge } from "@/components/ui/RiskBadge";
import { localizePath, type Locale } from "@/lib/i18n";

interface IncludedSkillsListProps {
  locale: Locale;
  skills: Skill[];
}

export function IncludedSkillsList({ locale, skills }: IncludedSkillsListProps) {
  return (
    <div className="space-y-2">
      {skills.map((skill, i) => (
        <Link
          key={skill.id}
          href={localizePath(locale, `/skills/${skill.id}`)}
          className="flex items-center gap-3 rounded-lg border border-border px-4 py-3 transition-colors hover:border-border-hover hover:bg-bg-secondary"
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-bg-tertiary text-xs font-semibold text-text-secondary">
            {i + 1}
          </span>
          <div className="flex-1 min-w-0">
            <span className="text-sm font-medium text-text">{skill.name}</span>
            <p className="text-xs text-text-secondary truncate">{skill.description}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <RiskBadge locale={locale} level={skill.taxonomy.risk_level} />
            <ScoreBadge score={skill.score_total} size="sm" />
          </div>
        </Link>
      ))}
    </div>
  );
}
