import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EvaluationChart } from "@/components/skills/EvaluationChart";
import { EvaluationResults } from "@/components/skills/EvaluationResults";
import { getDictionary } from "@/dictionaries";
import { getSkillById } from "@/lib/data";
import { getLocaleAlternates, isLocale, localizePath, type Locale } from "@/lib/i18n";

interface EvaluatePageProps {
  params: Promise<{ locale: string; id: string }>;
}

export async function generateMetadata({
  params,
}: EvaluatePageProps): Promise<Metadata> {
  const routeParams = await params;
  const id = routeParams?.id || "";
  const locale = routeParams?.locale;
  const safeLocale: Locale = isLocale(locale) ? locale : "en";
  const skill = getSkillById(id, safeLocale);
  const alternates = getLocaleAlternates(`/skills/${id}/evaluate`);

  return {
    title: skill ? `${skill.name} Evaluation` : "Skill Evaluation",
    description: skill?.description,
    alternates: {
      canonical: alternates.canonical,
      languages: alternates.languages,
    },
  };
}

export default async function EvaluatePage({ params }: EvaluatePageProps) {
  const routeParams = await params;
  const locale = routeParams?.locale;
  const id = routeParams?.id || "";
  const safeLocale: Locale = isLocale(locale) ? locale : "en";
  const dictionary = await getDictionary(safeLocale);
  const skill = getSkillById(id, safeLocale);

  if (!skill) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-6">
      <div className="mb-4 flex items-center gap-2 text-sm">
        <Link
          href={localizePath(safeLocale, "/skills")}
          className="text-text-secondary transition-colors hover:text-text"
        >
          {dictionary.nav.skills}
        </Link>
        <svg className="h-4 w-4 text-text-tertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <Link
          href={localizePath(safeLocale, `/skills/${skill.id}`)}
          className="text-text-secondary transition-colors hover:text-text"
        >
          {skill.name}
        </Link>
        <svg className="h-4 w-4 text-text-tertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <span className="font-medium text-text">{dictionary.detail.evaluate}</span>
      </div>

      <h1 className="text-2xl font-bold text-text">{dictionary.evaluate_page.title}</h1>
      <div className="mt-2 rounded-lg bg-bg-tertiary px-4 py-2 font-mono text-sm text-text-secondary">
        claw skill evaluate {skill.id}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div>
          <h2 className="mb-4 text-base font-semibold text-text">
            {dictionary.evaluate_page.score_breakdown}
          </h2>
          <div className="rounded-xl border border-border p-5">
            <EvaluationChart locale={safeLocale} scores={skill.score_detail} />
          </div>
        </div>

        <div>
          <h2 className="mb-4 text-base font-semibold text-text">
            {dictionary.evaluate_page.check_results}
          </h2>
          <EvaluationResults
            dictionary={dictionary}
            checks={skill.evaluation_checks}
            scoreTotal={skill.score_total}
          />
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <Link
          href={localizePath(safeLocale, `/skills/${skill.id}`)}
          className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-bg-secondary hover:text-text"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          {dictionary.evaluate_page.back}
        </Link>
      </div>
    </div>
  );
}
