"use client";

import { useMemo, useState } from "react";
import { Chip } from "@/components/ui/Chip";
import type { SecurityEvent } from "@/lib/types";
import { cn } from "@/lib/utils";

interface SecurityTimelineProps {
  locale: "en" | "zh";
  events: SecurityEvent[];
}

const severityClassMap = {
  critical: "border-danger/30 bg-danger/8 text-danger",
  high: "border-warning/30 bg-warning/8 text-warning",
  medium: "border-primary/30 bg-primary-light text-primary",
} as const;

export function SecurityTimeline({
  locale,
  events,
}: SecurityTimelineProps) {
  const [severityFilter, setSeverityFilter] = useState<"all" | SecurityEvent["severity"]>("all");
  const [productFilter, setProductFilter] = useState<string>("all");
  const [openId, setOpenId] = useState<string | null>(events[0]?.id ?? null);
  const products = useMemo(
    () => ["all", ...Array.from(new Set(events.map((event) => event.product)))],
    [events]
  );
  const filteredEvents = useMemo(
    () =>
      events.filter((event) => {
        const matchesSeverity =
          severityFilter === "all" || event.severity === severityFilter;
        const matchesProduct =
          productFilter === "all" || event.product === productFilter;

        return matchesSeverity && matchesProduct;
      }),
    [events, productFilter, severityFilter]
  );
  const criticalCount = events.filter((event) => event.severity === "critical").length;
  const highCount = events.filter((event) => event.severity === "high").length;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          label={locale === "zh" ? "事件总数" : "Total Incidents"}
          value={String(events.length)}
          tone="neutral"
        />
        <StatCard
          label={locale === "zh" ? "严重级别 Critical" : "Critical Severity"}
          value={String(criticalCount)}
          tone="critical"
        />
        <StatCard
          label={locale === "zh" ? "高危级别 High" : "High Severity"}
          value={String(highCount)}
          tone="high"
        />
      </div>

      <div className="rounded-2xl border border-border bg-bg-secondary/45 p-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-text-tertiary">
              {locale === "zh" ? "按严重级别筛选" : "Filter by Severity"}
            </p>
            <div className="flex flex-wrap gap-2">
              <Chip
                label={locale === "zh" ? "全部" : "All"}
                active={severityFilter === "all"}
                onClick={() => setSeverityFilter("all")}
              />
              <Chip
                label="Critical"
                active={severityFilter === "critical"}
                onClick={() => setSeverityFilter("critical")}
              />
              <Chip
                label="High"
                active={severityFilter === "high"}
                onClick={() => setSeverityFilter("high")}
              />
              <Chip
                label="Medium"
                active={severityFilter === "medium"}
                onClick={() => setSeverityFilter("medium")}
              />
            </div>
          </div>

          <label className="flex flex-col gap-2 text-sm text-text-secondary">
            <span className="text-xs font-medium uppercase tracking-wide text-text-tertiary">
              {locale === "zh" ? "按产品筛选" : "Filter by Product"}
            </span>
            <select
              value={productFilter}
              onChange={(event) => setProductFilter(event.target.value)}
              className="min-w-56 rounded-xl border border-border bg-bg px-3 py-2 text-sm text-text outline-none transition-colors hover:border-border-hover focus:border-primary"
            >
              {products.map((product) => (
                <option key={product} value={product}>
                  {product === "all" ? (locale === "zh" ? "全部产品" : "All Products") : product}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="relative pl-6">
        <div className="absolute bottom-0 left-2 top-0 w-px bg-border" />
        <div className="space-y-6">
          {filteredEvents.map((event) => {
          const isOpen = openId === event.id;
          return (
            <article key={event.id} className="relative">
              <div
                className={cn(
                  "absolute left-[-1.625rem] top-6 h-4 w-4 rounded-full border-2 bg-bg",
                  event.severity === "critical"
                    ? "border-danger"
                    : event.severity === "high"
                      ? "border-warning"
                      : "border-primary"
                )}
              />
              <div className="rounded-2xl border border-border bg-bg-secondary/45 p-5 transition-colors hover:border-border-hover">
                <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-text-tertiary">
                  <time dateTime={event.date}>{event.date}</time>
                  <span className="text-border">/</span>
                  <span>{event.product}</span>
                  <span
                    className={cn(
                      "rounded-full border px-2 py-0.5 font-medium uppercase tracking-wide",
                      severityClassMap[event.severity]
                    )}
                  >
                    {event.severity}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : event.id)}
                  className="flex w-full items-start justify-between gap-4 text-left"
                >
                  <div>
                    <h2 className="text-lg font-semibold text-text">{event.title}</h2>
                    <p className="mt-2 text-sm text-text-secondary">{event.summary}</p>
                  </div>
                  <span
                    className={cn(
                      "mt-1 shrink-0 rounded-full border border-border px-2 py-1 text-xs text-text-secondary transition-transform",
                      isOpen && "rotate-180"
                    )}
                  >
                    v
                  </span>
                </button>

                {isOpen && (
                  <div className="mt-4 space-y-3 border-t border-border pt-4 text-sm">
                    <DetailRow
                      label={locale === "zh" ? "攻击路径" : "Attack Vector"}
                      value={event.attack_vector}
                    />
                    <DetailRow
                      label={locale === "zh" ? "影响范围" : "Impact"}
                      value={event.impact}
                    />
                    <DetailRow
                      label={locale === "zh" ? "公开响应" : "Response"}
                      value={event.response}
                    />
                    <div>
                      <p className="mb-1 text-xs font-medium uppercase tracking-wide text-text-tertiary">
                        {locale === "zh" ? "来源" : "Source"}
                      </p>
                      <a
                        href={event.source_url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-primary hover:text-primary-hover"
                      >
                        {event.source_name}
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </article>
          );
          })}
        </div>
      </div>

      {filteredEvents.length === 0 && (
        <div className="rounded-2xl border border-border p-8 text-center text-sm text-text-secondary">
          {locale === "zh"
            ? "当前筛选条件下没有事件。"
            : "No incidents match the current filters."}
        </div>
      )}
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="mb-1 text-xs font-medium uppercase tracking-wide text-text-tertiary">
        {label}
      </p>
      <p className="text-text-secondary">{value}</p>
    </div>
  );
}

function StatCard({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "neutral" | "critical" | "high";
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border p-4",
        tone === "neutral" && "border-border bg-bg-secondary/45",
        tone === "critical" && "border-danger/20 bg-danger/8",
        tone === "high" && "border-warning/20 bg-warning/8"
      )}
    >
      <p className="text-xs font-medium uppercase tracking-wide text-text-tertiary">
        {label}
      </p>
      <p className="mt-2 text-3xl font-bold text-text">{value}</p>
    </div>
  );
}
