"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { getSortOptions } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { SortOption } from "@/lib/types";
import { localizePath, type Locale } from "@/lib/i18n";

interface SortControlsProps {
  locale: Locale;
  label: string;
}

export function SortControls({ locale, label }: SortControlsProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentSort = (searchParams.get("sort") as SortOption) || "score";
  const options = getSortOptions(locale);

  function handleSort(value: SortOption) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", value);
    router.push(localizePath(locale, `/skills?${params.toString()}`));
  }

  return (
    <div className="flex items-center gap-1">
      <span className="text-xs text-text-tertiary mr-1">{label}</span>
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => handleSort(opt.value)}
          className={cn(
            "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
            currentSort === opt.value
              ? "bg-bg-tertiary text-text"
              : "text-text-tertiary hover:text-text-secondary"
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
