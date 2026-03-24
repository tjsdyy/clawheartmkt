import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { DimensionSidebar } from "@/components/skills/DimensionSidebar";
import { FilterChips } from "@/components/skills/FilterChips";
import { SkillCard } from "@/components/skills/SkillCard";
import { SortControls } from "@/components/skills/SortControls";
import { TagGroup } from "@/components/skills/TagGroup";
import { getDictionary, type Dictionary } from "@/dictionaries";
import { getDimensions, getTagLabel } from "@/lib/constants";
import { aggregateByDimension, filterSkills, sortSkills } from "@/lib/data";
import { getLocaleAlternates, isLocale, localizePath, type Locale } from "@/lib/i18n";
import type { DimensionKey, SortOption } from "@/lib/types";
import { formatMessage } from "@/lib/utils";

interface SkillsPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = (await params)?.locale;
  const safeLocale: Locale = isLocale(locale) ? locale : "en";
  const dictionary = await getDictionary(safeLocale);
  const alternates = getLocaleAlternates("/skills");

  return {
    title: dictionary.home.title,
    description: dictionary.home.subtitle,
    alternates: {
      canonical: alternates.canonical,
      languages: alternates.languages,
    },
  };
}

export default async function SkillsPage({
  params,
  searchParams,
}: SkillsPageProps) {
  const [routeParams, search] = await Promise.all([params, searchParams]);
  const locale = routeParams?.locale;
  const safeLocale: Locale = isLocale(locale) ? locale : "en";
  const dictionary = await getDictionary(safeLocale);
  const dimensions = getDimensions(safeLocale);
  const dimension = (search.dim as DimensionKey) || "industry";
  const hasFilter = dimensions.some((item) => search[item.key]) || search.risk_level;

  if (hasFilter) {
    return (
      <ListView
        locale={safeLocale}
        dictionary={dictionary}
        params={search}
      />
    );
  }

  return (
    <AggregationView
      locale={safeLocale}
      dictionary={dictionary}
      dimension={dimension}
    />
  );
}

function AggregationView({
  locale,
  dictionary,
  dimension,
}: {
  locale: Locale;
  dictionary: Dictionary;
  dimension: DimensionKey;
}) {
  const groups = aggregateByDimension(locale, dimension, 20);
  const totalSkills = groups.reduce((sum, group) => sum + group.total, 0);
  const heroStats = [
    {
      label: locale === "zh" ? "已收录技能" : "Indexed Skills",
      value: totalSkills.toString(),
    },
    {
      label: locale === "zh" ? "分类维度" : "Classification Axes",
      value: getDimensions(locale).length.toString(),
    },
    {
      label: locale === "zh" ? "覆盖场景" : "Coverage Segments",
      value: groups.length.toString(),
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 pt-6">
      <section className="noise-overlay relative mb-8 overflow-hidden rounded-[2rem] border border-border bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(240,248,255,0.92))] px-6 py-8 shadow-[0_24px_64px_rgba(74,121,167,0.12)] sm:px-8 sm:py-10">
        <div className="hero-orb -left-12 top-8 h-28 w-28 bg-sky-300/30" />
        <div className="hero-orb right-10 top-4 h-24 w-24 bg-cyan-200/40" />
        <div className="hero-orb bottom-6 right-20 h-20 w-20 bg-blue-200/40" />

        <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_20rem] lg:items-end">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary-light px-4 py-2 text-[11px] uppercase tracking-[0.28em] text-primary">
              {locale === "zh" ? "Agent 原生技能市场" : "Agent-Native Skills Market"}
            </div>
            <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-text sm:text-5xl lg:text-6xl">
              {locale === "zh"
                ? "发现、评测并组合可直接投入生产的 Agent 技能"
                : "Discover, evaluate, and deploy production-ready agent skills"}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-text-secondary sm:text-lg">
              {locale === "zh"
                ? "围绕 Agent 安全场景，集中展示可发现、可评测、可组合的技能资产，帮助你更快完成筛选、验证与上架判断。"
                : "A marketplace for agent security workflows, bringing discovery, evaluation, and deployment decisions into one streamlined entry point."}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={localizePath(locale, "/skills-evaluate")}
                className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white shadow-[0_14px_32px_rgba(28,125,242,0.22)] transition-transform hover:-translate-y-0.5 hover:bg-primary-hover"
              >
                {locale === "zh" ? "立即评测 Skills" : "Evaluate Skills"}
              </Link>
              <Link
                href={localizePath(locale, "/packages")}
                className="inline-flex items-center justify-center rounded-full border border-border bg-white/80 px-5 py-3 text-sm font-semibold text-text transition-colors hover:border-border-hover hover:bg-white"
              >
                {locale === "zh" ? "浏览技能包" : "Browse Packages"}
              </Link>
            </div>
          </div>

          <div className="grid gap-3">
            {heroStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-[1.4rem] border border-border bg-white/72 p-4"
              >
                <p className="text-xs uppercase tracking-[0.24em] text-text-tertiary">
                  {stat.label}
                </p>
                <p className="mt-2 text-3xl font-semibold text-text">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div>
        <Suspense fallback={null}>
          <DimensionSidebar locale={locale} activeDimension={dimension} />
        </Suspense>

        {groups.map((group) => (
          <TagGroup
            key={group.tag}
            locale={locale}
            tag={group.tag}
            skills={group.skills}
            total={group.total}
            dimension={dimension}
          />
        ))}

        {groups.length === 0 && (
          <p className="text-sm text-text-tertiary">{dictionary.home.no_skills}</p>
        )}
      </div>
    </div>
  );
}

function ListView({
  locale,
  dictionary,
  params,
}: {
  locale: Locale;
  dictionary: Dictionary;
  params: Record<string, string | string[] | undefined>;
}) {
  const dimensions = getDimensions(locale);
  const activeDim = dimensions.find((item) => params[item.key]);
  const activeTag = activeDim
    ? String(
        Array.isArray(params[activeDim.key])
          ? params[activeDim.key]![0]
          : params[activeDim.key]
      )
    : "";

  const sort = (params.sort as SortOption) || "score";
  const filtered = filterSkills(params as Record<string, string | string[]>, locale);
  const sorted = sortSkills(filtered, sort);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 pt-6">
      <div className="mb-4 flex items-center gap-2 text-sm">
        <Link
          href={localizePath(locale, "/skills")}
          className="text-text-secondary transition-colors hover:text-text"
        >
          {dictionary.nav.skills}
        </Link>
        <svg className="h-4 w-4 text-text-tertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        {activeDim && (
          <>
            <span className="text-text-secondary">{activeDim.label}</span>
            <svg className="h-4 w-4 text-text-tertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="font-medium text-text">{getTagLabel(locale, activeTag)}</span>
          </>
        )}
      </div>

      <div className="mb-6 rounded-[1.8rem] border border-border bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(241,248,255,0.92))] p-6 shadow-[0_22px_60px_rgba(74,121,167,0.12)]">
        <h1 className="text-3xl font-semibold text-text">
          {activeDim
            ? `${getTagLabel(locale, activeTag)} ${dictionary.list.skills_suffix}`
            : dictionary.list.all_skills}
        </h1>
        <p className="mt-2 text-sm text-text-secondary">
          {formatMessage(dictionary.list.skills_found, { count: sorted.length })}
        </p>
      </div>

      <div className="glass-panel mb-6 rounded-[1.6rem] p-4">
        <Suspense fallback={null}>
          <FilterChips
            locale={locale}
            activeDimension={activeDim?.key || ""}
          />
        </Suspense>
      </div>

      <div className="mb-4 flex items-center justify-between">
        <Suspense fallback={null}>
          <SortControls locale={locale} label={`${dictionary.list.sort}:`} />
        </Suspense>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {sorted.map((skill) => (
          <SkillCard key={skill.id} locale={locale} skill={skill} />
        ))}
      </div>

      {sorted.length === 0 && (
        <div className="glass-panel rounded-[1.6rem] p-8 text-center">
          <p className="text-sm text-text-tertiary">{dictionary.list.no_match}</p>
          <Link
            href={localizePath(locale, "/skills")}
            className="mt-2 inline-block text-sm font-medium text-primary hover:text-primary-hover"
          >
            {dictionary.list.clear_filters}
          </Link>
        </div>
      )}
    </div>
  );
}
