"use client";

import Link from "next/link";
import { useMemo } from "react";
import { getTagLabel } from "@/lib/constants";
import { searchSkills } from "@/lib/data";
import { ScoreBadge } from "@/components/ui/ScoreBadge";
import { localizePath, type Locale } from "@/lib/i18n";

interface SearchResultsProps {
  locale: Locale;
  query: string;
  onSelect: () => void;
}

export function SearchResults({
  locale,
  query,
  onSelect,
}: SearchResultsProps) {
  const results = useMemo(() => {
    if (!query.trim()) {
      return [];
    }

    return searchSkills(query.trim(), locale).slice(0, 8);
  }, [locale, query]);

  if (results.length === 0 && query.trim()) {
    return (
      <div className="glass-panel absolute top-full left-0 right-0 z-50 mt-2 rounded-2xl p-3">
        <p className="text-sm text-text-tertiary">{locale === "zh" ? "未找到结果" : "No results found"}</p>
      </div>
    );
  }

  if (results.length === 0) return null;

  return (
    <div className="glass-panel absolute top-full left-0 right-0 z-50 mt-2 rounded-2xl">
      <div className="max-h-80 overflow-y-auto p-1">
        {results.map((skill) => (
          <Link
            key={skill.id}
            href={localizePath(locale, `/skills/${skill.id}`)}
            onClick={onSelect}
            className="flex items-center justify-between rounded-xl px-3 py-2 text-sm transition-colors hover:bg-primary-light"
          >
            <div>
              <span className="font-medium text-text">{skill.name}</span>
              <span className="ml-2 text-text-tertiary text-xs">
                {getTagLabel(locale, skill.taxonomy.industry[0])}
              </span>
            </div>
            <ScoreBadge score={skill.score_total} size="sm" />
          </Link>
        ))}
      </div>
    </div>
  );
}
