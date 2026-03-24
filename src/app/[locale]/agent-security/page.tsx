import type { Metadata } from "next";
import { SecurityTimeline } from "@/components/security/SecurityTimeline";
import { getDictionary } from "@/dictionaries";
import { getSecurityEvents } from "@/data/security-events";
import { getLocaleAlternates, isLocale, type Locale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = (await params)?.locale;
  const safeLocale: Locale = isLocale(locale) ? locale : "en";
  const alternates = getLocaleAlternates("/agent-security");

  return {
    title: safeLocale === "zh" ? "Agent 安全事件" : "Agent Security Incidents",
    description:
      safeLocale === "zh"
        ? "按时间线查看近期公开披露的 Agent 安全事件。"
        : "A reverse-chronological timeline of recently disclosed agent security incidents.",
    alternates: {
      canonical: alternates.canonical,
      languages: alternates.languages,
    },
  };
}

export default async function AgentSecurityPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = (await params)?.locale;
  const safeLocale: Locale = isLocale(locale) ? locale : "en";
  await getDictionary(safeLocale);
  const events = getSecurityEvents(safeLocale);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="mb-8 max-w-3xl">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">
          {safeLocale === "zh" ? "Agent 安全" : "Agent Security"}
        </p>
        <h1 className="mt-3 text-3xl font-bold text-text">
          {safeLocale === "zh" ? "近期 Agent 安全事件时间线" : "Recent Agent Security Timeline"}
        </h1>
        <p className="mt-3 text-sm leading-6 text-text-secondary">
          {safeLocale === "zh"
            ? "以下内容为基于公开披露资料整理的 mock 数据，按披露时间倒序排列。点击标题可展开查看事件明细与来源。"
            : "This page uses mock data curated from public disclosures. Entries are sorted newest first, and each title expands to show attack details and source links."}
        </p>
      </div>

      <SecurityTimeline locale={safeLocale} events={events} />
    </div>
  );
}
