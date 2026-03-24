import Link from "next/link";
import type { Skill } from "@/lib/types";
import { ScoreBadge } from "@/components/ui/ScoreBadge";
import { localizePath, type Locale } from "@/lib/i18n";

interface RelatedSkillsProps {
  locale: Locale;
  title: string;
  skills: Skill[];
}

export function RelatedSkills({ locale, title, skills }: RelatedSkillsProps) {
  if (skills.length === 0) return null;

  return (
    <div>
      <h3 className="mb-2 text-sm font-semibold text-text">{title}</h3>
      <div className="space-y-1">
        {skills.map((skill) => (
          <Link
            key={skill.id}
            href={localizePath(locale, `/skills/${skill.id}`)}
            className="flex items-center justify-between rounded-lg border border-transparent px-3 py-2 text-sm transition-colors hover:border-border hover:bg-bg-secondary"
          >
            <span className="font-medium text-text">{skill.name}</span>
            <ScoreBadge score={skill.score_total} size="sm" />
          </Link>
        ))}
      </div>
    </div>
  );
}
