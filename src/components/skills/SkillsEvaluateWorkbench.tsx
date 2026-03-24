"use client";

import { useMemo, useState } from "react";
import type { Dictionary } from "@/dictionaries";
import { EvaluationChart } from "@/components/skills/EvaluationChart";
import { EvaluationResults } from "@/components/skills/EvaluationResults";
import { RiskBadge } from "@/components/ui/RiskBadge";
import { ScoreBadge } from "@/components/ui/ScoreBadge";
import { Button } from "@/components/ui/Button";
import type { Locale } from "@/lib/i18n";
import type { SkillsEvaluationResult } from "@/lib/types";

interface SkillsEvaluateWorkbenchProps {
  locale: Locale;
  dictionary: Dictionary;
}

const DEFAULT_URL = "https://github.com/example/skills-security-audit";

export function SkillsEvaluateWorkbench({
  locale,
  dictionary,
}: SkillsEvaluateWorkbenchProps) {
  const [input, setInput] = useState(DEFAULT_URL);
  const [result, setResult] = useState<SkillsEvaluationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const helperText =
    locale === "zh"
      ? "输入 GitHub skills 仓库地址，例如 https://github.com/org/repo"
      : "Enter a GitHub skills repository URL, for example https://github.com/org/repo";

  const parsedState = useMemo(() => parseGithubUrl(input), [input]);

  async function handleEvaluate() {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/skills-evaluate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          repoUrl: input.trim(),
          locale,
        }),
      });

      const payload = (await response.json()) as SkillsEvaluationResult & {
        error?: string;
      };

      if (!response.ok) {
        setResult(null);
        setError(
          payload.error ||
            (locale === "zh"
              ? "评测失败，请稍后重试。"
              : "Evaluation failed. Please try again.")
        );
        return;
      }

      setResult(payload);
    } catch {
      setResult(null);
      setError(
        locale === "zh"
          ? "评测失败，请稍后重试。"
          : "Evaluation failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-border bg-bg-secondary/45 p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
          <div className="flex-1">
            <label className="mb-2 block text-sm font-medium text-text">
              {locale === "zh" ? "GitHub Skills 地址" : "GitHub Skills URL"}
            </label>
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="https://github.com/org/repo"
              className="h-11 w-full rounded-xl border border-border bg-bg px-4 text-sm text-text outline-none transition-colors placeholder:text-text-tertiary focus:border-primary"
            />
            <p className="mt-2 text-xs text-text-tertiary">{helperText}</p>
          </div>
          <Button
            type="button"
            size="lg"
            disabled={!parsedState.valid || loading}
            onClick={handleEvaluate}
            className="w-full lg:w-auto"
          >
            {loading
              ? locale === "zh"
                ? "评测中..."
                : "Evaluating..."
              : locale === "zh"
                ? "立即评测"
                : "Evaluate Now"}
          </Button>
        </div>
      </section>

      {error && (
        <section className="rounded-2xl border border-danger/20 bg-danger/8 p-4 text-sm text-danger">
          {error}
        </section>
      )}

      {!result && (
        <section className="rounded-2xl border border-dashed border-border p-8 text-center">
          <h2 className="text-lg font-semibold text-text">
            {locale === "zh" ? "等待评测" : "Ready to Evaluate"}
          </h2>
          <p className="mt-2 text-sm text-text-secondary">
            {locale === "zh"
              ? "点击上方按钮后，这里会显示总分、风险、检查结果和修复建议。"
              : "After you click the button, this area will show the score, risk, findings, and remediation advice."}
          </p>
        </section>
      )}

      {result && (
        <>
          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <SummaryCard
              label={dictionary.evaluate_page.overall_score}
              value={<ScoreBadge score={result.scoreTotal} size="md" />}
            />
            <SummaryCard
              label={locale === "zh" ? "风险等级" : "Risk Level"}
              value={<RiskBadge locale={locale} level={result.risk} />}
            />
            <SummaryCard
              label={locale === "zh" ? "上架建议" : "Recommendation"}
              value={
                <span className="text-sm font-semibold text-text">
                  {result.recommendation}
                </span>
              }
            />
            <SummaryCard
              label={locale === "zh" ? "最后评测时间" : "Last Evaluated"}
              value={
                <span className="text-sm font-semibold text-text">
                  {result.repo.lastUpdated}
                </span>
              }
            />
          </section>

          <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-2xl border border-border p-5">
              <h2 className="mb-4 text-base font-semibold text-text">
                {locale === "zh" ? "核心维度评分" : "Core Scoring Dimensions"}
              </h2>
              <EvaluationChart locale={locale} scores={result.scoreDetail} />
            </div>

            <div className="rounded-2xl border border-border p-5">
              <h2 className="mb-4 text-base font-semibold text-text">
                {locale === "zh" ? "仓库解析信息" : "Repository Snapshot"}
              </h2>
              <dl className="space-y-3 text-sm">
                <InfoRow label="URL" value={result.repo.repoUrl} mono />
                <InfoRow label="Owner" value={result.repo.owner} />
                <InfoRow label="Repo" value={result.repo.repo} />
                <InfoRow
                  label={locale === "zh" ? "默认分支" : "Default Branch"}
                  value={result.repo.branch}
                />
                <InfoRow
                  label={locale === "zh" ? "最近更新" : "Last Updated"}
                  value={result.repo.lastUpdated}
                />
                <InfoRow label="Stars" value={String(result.repo.stars)} />
                <InfoRow label="Forks" value={String(result.repo.forks)} />
                <InfoRow
                  label={locale === "zh" ? "Open Issues" : "Open Issues"}
                  value={String(result.repo.openIssues)}
                />
                <InfoRow
                  label={locale === "zh" ? "检测到的文件" : "Detected Files"}
                  value={result.repo.detectedFiles.join(", ")}
                />
              </dl>
            </div>
          </section>

          <section className="rounded-2xl border border-border p-5">
            <h2 className="mb-2 text-base font-semibold text-text">
              {locale === "zh" ? "评测摘要" : "Evaluation Summary"}
            </h2>
            <p className="text-sm leading-6 text-text-secondary">
              {result.summary}
            </p>
          </section>

          <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
            <EvaluationResults
              dictionary={dictionary}
              checks={result.checks}
              scoreTotal={result.scoreTotal}
            />

            <div className="rounded-2xl border border-border p-5">
              <h2 className="mb-4 text-base font-semibold text-text">
                {locale === "zh" ? "优先修复建议" : "Prioritized Remediation"}
              </h2>
              <div className="space-y-3">
                {result.recommendations.map((item, index) => (
                  <div
                    key={item}
                    className="rounded-xl border border-border bg-bg-secondary/40 p-4"
                  >
                    <p className="text-xs font-medium uppercase tracking-wide text-text-tertiary">
                      {index === 0 ? "P0" : index === 1 ? "P1" : "P2"}
                    </p>
                    <p className="mt-2 text-sm text-text-secondary">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}

function SummaryCard({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-border bg-bg-secondary/45 p-4">
      <p className="text-xs font-medium uppercase tracking-wide text-text-tertiary">
        {label}
      </p>
      <div className="mt-3">{value}</div>
    </div>
  );
}

function InfoRow({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div>
      <dt className="text-xs font-medium uppercase tracking-wide text-text-tertiary">
        {label}
      </dt>
      <dd
        className={
          mono
            ? "mt-1 break-all font-mono text-text-secondary"
            : "mt-1 text-text-secondary"
        }
      >
        {value}
      </dd>
    </div>
  );
}

function parseGithubUrl(input: string) {
  try {
    const url = new URL(input.trim());
    const parts = url.pathname.split("/").filter(Boolean);

    if (url.hostname !== "github.com" || parts.length < 2) {
      return { valid: false };
    }

    return {
      valid: true,
      owner: parts[0],
      repo: parts[1].replace(/\.git$/, ""),
    };
  } catch {
    return { valid: false };
  }
}
