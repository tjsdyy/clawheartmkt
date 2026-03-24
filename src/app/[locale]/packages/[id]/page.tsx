import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IncludedSkillsList } from "@/components/packages/IncludedSkillsList";
import { WorkflowDiagram } from "@/components/packages/WorkflowDiagram";
import { Badge } from "@/components/ui/Badge";
import { CopyButton } from "@/components/ui/CopyButton";
import { ScoreBadge } from "@/components/ui/ScoreBadge";
import { getDictionary } from "@/dictionaries";
import { getTagLabel } from "@/lib/constants";
import { getPackageById, getSkillsByIds } from "@/lib/data";
import { getLocaleAlternates, isLocale, localizePath, type Locale } from "@/lib/i18n";
import { formatMessage, formatNumber } from "@/lib/utils";

interface PackageDetailPageProps {
  params: Promise<{ locale: string; id: string }>;
}

export async function generateMetadata({
  params,
}: PackageDetailPageProps): Promise<Metadata> {
  const routeParams = await params;
  const id = routeParams?.id || "";
  const locale = routeParams?.locale;
  const safeLocale: Locale = isLocale(locale) ? locale : "en";
  const pkg = getPackageById(id, safeLocale);
  const alternates = getLocaleAlternates(`/packages/${id}`);

  return {
    title: pkg?.name || "Package",
    description: pkg?.description,
    alternates: {
      canonical: alternates.canonical,
      languages: alternates.languages,
    },
  };
}

export default async function PackageDetailPage({
  params,
}: PackageDetailPageProps) {
  const routeParams = await params;
  const locale = routeParams?.locale;
  const id = routeParams?.id || "";
  const safeLocale: Locale = isLocale(locale) ? locale : "en";
  const dictionary = await getDictionary(safeLocale);
  const pkg = getPackageById(id, safeLocale);

  if (!pkg) notFound();

  const skillIds = pkg.skills.sort((a, b) => a.order - b.order).map((item) => item.id);
  const skills = getSkillsByIds(skillIds, safeLocale);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="mb-4 flex items-center gap-2 text-sm">
        <Link
          href={localizePath(safeLocale, "/packages")}
          className="text-text-secondary transition-colors hover:text-text"
        >
          {dictionary.nav.packages}
        </Link>
        <svg className="h-4 w-4 text-text-tertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <span className="font-medium text-text">{pkg.name}</span>
      </div>

      <div className="rounded-xl border border-border p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <svg className="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
              <h1 className="text-2xl font-bold text-text">{pkg.name}</h1>
            </div>
            <p className="mt-2 text-text-secondary">{pkg.long_description}</p>
            <div className="mt-3 flex items-center gap-4 text-sm text-text-tertiary">
              <span>
                {formatMessage(dictionary.packages_page.skills_count, {
                  count: pkg.skills.length,
                })}
              </span>
              <span>
                {formatNumber(pkg.installs)} {dictionary.detail.installs}
              </span>
              <span>
                {dictionary.detail.by} {pkg.author}
              </span>
            </div>
          </div>
          <ScoreBadge score={pkg.avg_score} size="md" />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <CopyButton
            text={`claw install ${pkg.id}`}
            label={dictionary.packages_page.install_all}
            copiedLabel={dictionary.copy.copied}
          />
          <div className="flex flex-wrap gap-1.5">
            {pkg.tags.map((tag) => (
              <Badge key={tag} variant="primary">
                {getTagLabel(safeLocale, tag)}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {pkg.workflow.length > 0 && (
        <section className="mt-6 rounded-xl border border-border p-5">
          <h2 className="mb-3 text-base font-semibold text-text">
            {dictionary.packages_page.workflow}
          </h2>
          <WorkflowDiagram steps={skills.map((skill) => skill.name)} />
        </section>
      )}

      <section className="mt-6">
        <h2 className="mb-3 text-base font-semibold text-text">
          {dictionary.packages_page.included_skills}
        </h2>
        <IncludedSkillsList locale={safeLocale} skills={skills} />
      </section>
    </div>
  );
}
