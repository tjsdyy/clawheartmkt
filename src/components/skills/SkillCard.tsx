import Link from "next/link";
import type { Skill } from "@/lib/types";
import { ScoreBadge } from "@/components/ui/ScoreBadge";
import { RiskBadge } from "@/components/ui/RiskBadge";
import { Badge } from "@/components/ui/Badge";
import { formatNumber } from "@/lib/utils";
import { getTagLabel } from "@/lib/constants";
import { localizePath, type Locale } from "@/lib/i18n";

interface SkillCardProps {
  locale: Locale;
  skill: Skill;
}

export function SkillCard({ locale, skill }: SkillCardProps) {
  return (
    <Link
      href={localizePath(locale, `/skills/${skill.id}`)}
      className="noise-overlay group block overflow-hidden rounded-[1.6rem] border border-border bg-[linear-gradient(180deg,rgba(255,255,255,0.97),rgba(242,248,255,0.92))] p-5 transition-all hover:-translate-y-1 hover:border-primary/20 hover:shadow-[0_20px_52px_rgba(74,121,167,0.12)]"
    >
      <div className="hero-orb -top-6 right-0 h-20 w-20 bg-sky-200/45" />
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="truncate text-sm font-semibold text-text transition-colors group-hover:text-primary">{skill.name}</h3>
            <span className="text-xs text-text-tertiary">v{skill.version}</span>
          </div>
          <p className="mt-2 line-clamp-3 text-sm leading-6 text-text-secondary">{skill.description}</p>
        </div>
        <div className="flex flex-col items-end gap-1 shrink-0">
          <div className="rounded-full border border-border bg-white/80 px-2.5 py-1">
            <ScoreBadge score={skill.score_total} />
          </div>
          <RiskBadge locale={locale} level={skill.taxonomy.risk_level} />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-text-tertiary">
        <span>{locale === "zh" ? `${formatNumber(skill.installs)} 安装量` : `${formatNumber(skill.installs)} installs`}</span>
        <span>{locale === "zh" ? `${Math.round(skill.success_rate * 100)}% 成功率` : `${Math.round(skill.success_rate * 100)}% success`}</span>
        <span>{locale === "zh" ? `作者 ${skill.author}` : `by ${skill.author}`}</span>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {skill.taxonomy.role.slice(0, 2).map((r) => (
          <Badge key={r} variant="outline">{getTagLabel(locale, r)}</Badge>
        ))}
        {skill.taxonomy.capability.slice(0, 2).map((c) => (
          <Badge key={c}>{getTagLabel(locale, c)}</Badge>
        ))}
      </div>
    </Link>
  );
}
