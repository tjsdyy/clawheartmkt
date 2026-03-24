import Link from "next/link";
import type { Skill, DimensionKey } from "@/lib/types";
import { getTagLabel } from "@/lib/constants";
import { ScoreBadge } from "@/components/ui/ScoreBadge";
import { ITEMS_PER_GROUP } from "@/lib/constants";
import { localizePath, type Locale } from "@/lib/i18n";

interface TagGroupProps {
  locale: Locale;
  tag: string;
  skills: Skill[];
  total: number;
  dimension: DimensionKey;
}

export function TagGroup({
  locale,
  tag,
  skills,
  total,
  dimension,
}: TagGroupProps) {
  const displayed = skills.slice(0, ITEMS_PER_GROUP);

  return (
    <section className="mb-10">
      <div className="sticky top-[10rem] z-20 mb-4 flex items-center justify-between rounded-2xl border border-border bg-[rgba(255,255,255,0.86)] px-4 py-3 shadow-[0_16px_36px_rgba(74,121,167,0.1)] backdrop-blur-xl">
        <h3 className="text-sm font-semibold text-text">{getTagLabel(locale, tag)}</h3>
        <span className="text-xs text-text-tertiary">
          {locale === "zh" ? `${total} 个技能` : `${total} skills`}
        </span>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {displayed.map((skill) => (
          <SkillCardCompact key={skill.id} locale={locale} skill={skill} />
        ))}
      </div>
      {total > ITEMS_PER_GROUP && (
        <Link
          href={localizePath(locale, `/skills?${dimension}=${tag}`)}
          className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary-hover"
        >
          {locale === "zh" ? `查看全部 ${total} 个` : `View all ${total}`}
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      )}
    </section>
  );
}

function SkillCardCompact({
  locale,
  skill,
}: {
  locale: Locale;
  skill: Skill;
}) {
  return (
    <Link
      href={localizePath(locale, `/skills/${skill.id}`)}
      className="noise-overlay group relative overflow-hidden rounded-[1.4rem] border border-border bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(243,249,255,0.92))] p-4 transition-all hover:-translate-y-1 hover:border-primary/20 hover:shadow-[0_18px_44px_rgba(74,121,167,0.12)]"
    >
      <div className="hero-orb -right-6 top-4 h-16 w-16 bg-sky-200/40" />
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h4 className="text-sm font-semibold text-text transition-colors group-hover:text-primary">{skill.name}</h4>
          <p className="mt-2 line-clamp-3 text-sm leading-6 text-text-secondary">
            {skill.description}
          </p>
        </div>
        <div className="rounded-full border border-border bg-white/80 px-2.5 py-1">
          <ScoreBadge score={skill.score_total} size="sm" />
        </div>
      </div>
    </Link>
  );
}
