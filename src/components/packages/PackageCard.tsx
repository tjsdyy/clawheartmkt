import Link from "next/link";
import type { Package } from "@/lib/types";
import { ScoreBadge } from "@/components/ui/ScoreBadge";
import { Badge } from "@/components/ui/Badge";
import { formatNumber } from "@/lib/utils";
import { getTagLabel } from "@/lib/constants";
import { localizePath, type Locale } from "@/lib/i18n";

interface PackageCardProps {
  locale: Locale;
  pkg: Package;
}

export function PackageCard({ locale, pkg }: PackageCardProps) {
  return (
    <Link
      href={localizePath(locale, `/packages/${pkg.id}`)}
      className="block rounded-xl border border-border p-5 transition-colors hover:border-border-hover hover:bg-bg-secondary"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <svg className="h-5 w-5 text-primary shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            <h3 className="text-base font-semibold text-text truncate">{pkg.name}</h3>
          </div>
          <p className="mt-1.5 text-sm text-text-secondary line-clamp-2">{pkg.description}</p>
        </div>
        <ScoreBadge score={pkg.avg_score} />
      </div>

      <div className="mt-3 flex items-center gap-3 text-xs text-text-tertiary">
        <span>{locale === "zh" ? `${pkg.skills.length} 个技能` : `${pkg.skills.length} skills`}</span>
        <span>{locale === "zh" ? `${formatNumber(pkg.installs)} 安装量` : `${formatNumber(pkg.installs)} installs`}</span>
        <span>{locale === "zh" ? `作者 ${pkg.author}` : `by ${pkg.author}`}</span>
      </div>

      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {pkg.tags.map((tag) => (
          <Badge key={tag} variant="primary">
            {getTagLabel(locale, tag)}
          </Badge>
        ))}
      </div>
    </Link>
  );
}
