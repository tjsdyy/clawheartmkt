"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { getDimensions } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { DimensionKey } from "@/lib/types";
import { localizePath, type Locale } from "@/lib/i18n";

interface DimensionSidebarProps {
  locale: Locale;
  activeDimension: DimensionKey;
}

export function DimensionSidebar({
  locale,
  activeDimension,
}: DimensionSidebarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dimensions = getDimensions(locale);

  function handleClick(key: DimensionKey) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("dim", key);
    // Remove any filter params to stay in aggregation mode
    dimensions.forEach((d) => params.delete(d.key));
    router.push(localizePath(locale, `/skills?${params.toString()}`));
  }

  return (
    <div className="sticky top-[5.75rem] z-30 -mx-4 mb-10 px-4">
      <div className="glass-panel rounded-[1.5rem] px-3 py-3">
        <div className="mb-2 px-2 text-[11px] uppercase tracking-[0.26em] text-text-tertiary">
          {locale === "zh" ? "市场分类" : "Market Categories"}
        </div>
        <div className="scrollbar-none flex gap-2 overflow-x-auto">
          {dimensions.map((dim) => (
            <button
              key={dim.key}
              onClick={() => handleClick(dim.key)}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-all",
                activeDimension === dim.key
                  ? "border-primary/20 bg-primary-light text-primary shadow-[0_12px_28px_rgba(28,125,242,0.08)]"
                  : "border-border bg-white/72 text-text-secondary hover:border-border-hover hover:bg-white hover:text-text"
              )}
            >
              {dim.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
