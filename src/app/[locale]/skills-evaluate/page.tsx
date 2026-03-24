import type { Metadata } from "next";
import { SkillsEvaluateWorkbench } from "@/components/skills/SkillsEvaluateWorkbench";
import { getDictionary } from "@/dictionaries";
import { getLocaleAlternates, isLocale, type Locale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = (await params)?.locale;
  const safeLocale: Locale = isLocale(locale) ? locale : "en";
  const alternates = getLocaleAlternates("/skills-evaluate");

  return {
    title: safeLocale === "zh" ? "Skills 评测" : "Skills Evaluation",
    description:
      safeLocale === "zh"
        ? "输入 GitHub Skills 地址并立即生成评测结果。"
        : "Enter a GitHub skills URL and generate an instant evaluation.",
    alternates: {
      canonical: alternates.canonical,
      languages: alternates.languages,
    },
  };
}

export default async function SkillsEvaluatePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = (await params)?.locale;
  const safeLocale: Locale = isLocale(locale) ? locale : "en";
  const dictionary = await getDictionary(safeLocale);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="mb-8 max-w-3xl">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">
          {safeLocale === "zh" ? "Skills 评测" : "Skills Evaluation"}
        </p>
        <h1 className="mt-3 text-3xl font-bold text-text">
          {safeLocale === "zh" ? "即时 Skills 仓库评测" : "Instant Skills Repository Evaluation"}
        </h1>
        <p className="mt-3 text-sm leading-6 text-text-secondary">
          {safeLocale === "zh"
            ? "输入 GitHub skills 仓库地址后，页面会立刻生成一份 mock 评测报告，包含总分、风险、检查结果、修复建议和仓库解析信息。"
            : "Enter a GitHub skills repository URL to instantly generate a mock evaluation report with score, risk, findings, remediation advice, and repository parsing details."}
        </p>
      </div>

      <SkillsEvaluateWorkbench locale={safeLocale} dictionary={dictionary} />
    </div>
  );
}
