import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClientSupport } from "@/components/skills/ClientSupport";
import { EvaluationChart } from "@/components/skills/EvaluationChart";
import { RelatedSkills } from "@/components/skills/RelatedSkills";
import { Badge } from "@/components/ui/Badge";
import { CopyButton } from "@/components/ui/CopyButton";
import { RiskBadge } from "@/components/ui/RiskBadge";
import { ScoreBadge } from "@/components/ui/ScoreBadge";
import { getDictionary } from "@/dictionaries";
import { getDimensionLabel, getTagLabel } from "@/lib/constants";
import { getSkillById, getSkillsByIds } from "@/lib/data";
import { getLocaleAlternates, isLocale, localizePath, type Locale } from "@/lib/i18n";
import { formatMessage, formatNumber } from "@/lib/utils";
import { RunDemoButton } from "./RunDemoButton";

interface SkillDetailPageProps {
  params: Promise<{ locale: string; id: string }>;
}

export async function generateMetadata({
  params,
}: SkillDetailPageProps): Promise<Metadata> {
  const routeParams = await params;
  const id = routeParams?.id || "";
  const locale = routeParams?.locale;
  const safeLocale: Locale = isLocale(locale) ? locale : "en";
  const skill = getSkillById(id, safeLocale);
  const alternates = getLocaleAlternates(`/skills/${id}`);

  return {
    title: skill?.name || "Skill",
    description: skill?.description,
    alternates: {
      canonical: alternates.canonical,
      languages: alternates.languages,
    },
    openGraph: skill
      ? {
          locale: safeLocale,
          title: skill.name,
          description: skill.description,
          type: "article",
        }
      : undefined,
  };
}

export default async function SkillDetailPage({
  params,
}: SkillDetailPageProps) {
  const routeParams = await params;
  const locale = routeParams?.locale;
  const id = routeParams?.id || "";
  const safeLocale: Locale = isLocale(locale) ? locale : "en";
  const dictionary = await getDictionary(safeLocale);
  const skill = getSkillById(id, safeLocale);

  if (!skill) notFound();

  const related = getSkillsByIds(skill.related_skills, safeLocale);
  const similar = getSkillsByIds(skill.similar_skills, safeLocale);
  const deps = getSkillsByIds(skill.dependencies, safeLocale);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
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
        <span className="font-medium text-text">{skill.name}</span>
      </div>

      <div className="mb-6 rounded-xl border border-border p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-text">{skill.name}</h1>
              <span className="text-sm text-text-tertiary">v{skill.version}</span>
            </div>
            <p className="mt-2 text-text-secondary">{skill.long_description}</p>
            <div className="mt-3 flex items-center gap-4 text-sm text-text-tertiary">
              <span>
                {formatNumber(skill.installs)} {dictionary.detail.installs}
              </span>
              <span>
                {Math.round(skill.success_rate * 100)}% {dictionary.detail.success_rate}
              </span>
              <span>
                {dictionary.detail.by} {skill.author}
              </span>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <ScoreBadge score={skill.score_total} size="md" />
            <RiskBadge locale={safeLocale} level={skill.taxonomy.risk_level} />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <CopyButton
            text={`claw install ${skill.id}`}
            label={dictionary.detail.install}
            copiedLabel={dictionary.copy.copied}
          />
          <RunDemoButton
            skillId={skill.id}
            skillName={skill.name}
            labels={{
              button: dictionary.detail.run_demo,
              title: formatMessage(dictionary.demo_modal.title, { name: skill.name }),
              running: formatMessage(dictionary.demo_modal.running, { name: skill.name }),
              success: dictionary.demo_modal.success,
              output: dictionary.demo_modal.output,
              disclaimer: dictionary.demo_modal.disclaimer,
            }}
          />
          <Link
            href={localizePath(safeLocale, `/skills/${skill.id}/evaluate`)}
            className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-bg-secondary hover:text-text"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            {dictionary.detail.evaluate}
          </Link>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-xl border border-border p-5">
            <h2 className="mb-4 text-base font-semibold text-text">
              {dictionary.detail.eval_scores}
            </h2>
            <EvaluationChart locale={safeLocale} scores={skill.score_detail} />
          </section>

          <section className="rounded-xl border border-border p-5">
            <h2 className="mb-3 text-base font-semibold text-text">
              {dictionary.detail.client_support}
            </h2>
            <ClientSupport clients={skill.client_support} />
          </section>

          <section className="rounded-xl border border-border p-5">
            <h2 className="mb-3 text-base font-semibold text-text">
              {dictionary.detail.manifest}
            </h2>
            <div className="space-y-3">
              <div>
                <p className="mb-1 text-xs font-medium uppercase tracking-wide text-text-tertiary">
                  {dictionary.detail.triggers}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {skill.manifest.trigger.map((trigger) => (
                    <code key={trigger} className="rounded bg-bg-tertiary px-2 py-0.5 text-xs font-mono text-text-secondary">
                      {trigger}
                    </code>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-1 text-xs font-medium uppercase tracking-wide text-text-tertiary">
                  {dictionary.detail.tools}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {skill.manifest.tools.map((tool) => (
                    <Badge key={tool} variant="outline">
                      {tool}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-1 text-xs font-medium uppercase tracking-wide text-text-tertiary">
                  {dictionary.detail.parameters}
                </p>
                <div className="space-y-1">
                  {Object.entries(skill.manifest.parameters).map(([key, value]) => (
                    <div key={key} className="flex gap-2 text-sm">
                      <code className="font-mono text-text">{key}</code>
                      <span className="text-text-tertiary">-</span>
                      <span className="text-text-secondary">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="rounded-xl border border-border p-5">
            <h2 className="mb-3 text-base font-semibold text-text">
              {dictionary.detail.metadata}
            </h2>
            <div className="space-y-2.5">
              <MetaRow locale={safeLocale} label={getDimensionLabel(safeLocale, "industry")} values={skill.taxonomy.industry} />
              <MetaRow locale={safeLocale} label={getDimensionLabel(safeLocale, "role")} values={skill.taxonomy.role} />
              <MetaRow locale={safeLocale} label={getDimensionLabel(safeLocale, "capability")} values={skill.taxonomy.capability} />
              <MetaRow locale={safeLocale} label={getDimensionLabel(safeLocale, "use_case")} values={skill.taxonomy.use_case} />
              <MetaRow locale={safeLocale} label={getDimensionLabel(safeLocale, "tech_stack")} values={skill.taxonomy.tech_stack} />
            </div>
          </section>

          <RelatedSkills locale={safeLocale} title={dictionary.detail.related} skills={related} />
          <RelatedSkills locale={safeLocale} title={dictionary.detail.similar} skills={similar} />
          {deps.length > 0 && (
            <RelatedSkills
              locale={safeLocale}
              title={dictionary.detail.dependencies}
              skills={deps}
            />
          )}
        </div>
      </div>
    </div>
  );
}

function MetaRow({
  locale,
  label,
  values,
}: {
  locale: Locale;
  label: string;
  values: string[];
}) {
  return (
    <div>
      <p className="text-xs font-medium text-text-tertiary">{label}</p>
      <div className="mt-0.5 flex flex-wrap gap-1">
        {values.map((value) => (
          <Badge key={value}>{getTagLabel(locale, value)}</Badge>
        ))}
      </div>
    </div>
  );
}
