"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { getDimensions, getTagLabel, RISK_LEVELS } from "@/lib/constants";
import { Chip } from "@/components/ui/Chip";
import { localizePath, type Locale } from "@/lib/i18n";

interface FilterChipsProps {
  locale: Locale;
  activeDimension: string;
}

export function FilterChips({
  locale,
  activeDimension,
}: FilterChipsProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dimensions = getDimensions(locale);

  const toggleFilter = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      const current = params.getAll(key);
      if (current.includes(value)) {
        params.delete(key);
        current.filter((v) => v !== value).forEach((v) => params.append(key, v));
      } else {
        params.append(key, value);
      }
      router.push(localizePath(locale, `/skills?${params.toString()}`));
    },
    [locale, router, searchParams]
  );

  const riskVals = searchParams.getAll("risk_level");

  return (
    <div className="space-y-3">
      {/* Show other dimensions as filters */}
      {dimensions.filter((d) => d.key !== activeDimension).map((dim) => (
        <div key={dim.key}>
          <p className="mb-1.5 text-xs font-medium text-text-tertiary uppercase tracking-wide">
            {dim.label}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {dim.tags.map((tag) => (
              <Chip
                key={tag}
                label={getTagLabel(locale, tag)}
                active={searchParams.getAll(dim.key).includes(tag)}
                onClick={() => toggleFilter(dim.key, tag)}
              />
            ))}
          </div>
        </div>
      ))}
      {/* Risk level */}
      <div>
        <p className="mb-1.5 text-xs font-medium text-text-tertiary uppercase tracking-wide">
          {locale === "zh" ? "风险等级" : "Risk Level"}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {RISK_LEVELS.map((level) => (
            <Chip
              key={level}
              label={getTagLabel(locale, level)}
              active={riskVals.includes(level)}
              onClick={() => toggleFilter("risk_level", level)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
