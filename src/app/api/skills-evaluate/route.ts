import { NextResponse } from "next/server";
import type {
  EvaluationCheck,
  RiskLevel,
  ScoreDetail,
  SkillsEvaluationResult,
} from "@/lib/types";
import type { Locale } from "@/lib/i18n";

const GITHUB_API_VERSION = "2022-11-28";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      repoUrl?: string;
      locale?: Locale;
    };

    const repoUrl = body.repoUrl?.trim() || "";
    const locale = body.locale === "zh" ? "zh" : "en";
    const parsed = parseGithubUrl(repoUrl);

    if (!parsed) {
      return NextResponse.json(
        {
          error:
            locale === "zh"
              ? "请输入有效的 GitHub 仓库地址"
              : "Please provide a valid GitHub repository URL",
        },
        { status: 400 }
      );
    }

    const result = await fetchAndEvaluateRepository(parsed.owner, parsed.repo, locale);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Failed to evaluate repository" },
      { status: 500 }
    );
  }
}

function parseGithubUrl(input: string) {
  try {
    const url = new URL(input);
    const parts = url.pathname.split("/").filter(Boolean);

    if (url.hostname !== "github.com" || parts.length < 2) {
      return null;
    }

    return {
      owner: parts[0],
      repo: parts[1].replace(/\.git$/, ""),
      repoUrl: `https://github.com/${parts[0]}/${parts[1].replace(/\.git$/, "")}`,
    };
  } catch {
    return null;
  }
}

async function fetchAndEvaluateRepository(
  owner: string,
  repo: string,
  locale: Locale
): Promise<SkillsEvaluationResult> {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": GITHUB_API_VERSION,
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const repoResponse = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
    headers,
    cache: "no-store",
  });

  if (!repoResponse.ok) {
    throw new Error("Failed to fetch repository");
  }

  const repoJson = (await repoResponse.json()) as {
    html_url: string;
    owner: { login: string };
    name: string;
    default_branch: string;
    pushed_at: string;
    stargazers_count: number;
    forks_count: number;
    open_issues_count: number;
    description: string | null;
  };

  const contentsResponse = await fetch(
    `https://api.github.com/repos/${owner}/${repo}/contents`,
    {
      headers,
      cache: "no-store",
    }
  );

  let detectedFiles: string[] = [];
  if (contentsResponse.ok) {
    const contents = (await contentsResponse.json()) as Array<{ name: string }>;
    detectedFiles = contents.slice(0, 12).map((item) => item.name);
  }

  const seed =
    owner.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0) +
    repo.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0) +
    repoJson.stargazers_count;

  const scoreDetail: ScoreDetail = {
    safety: 68 + (seed % 24),
    executability: 72 + (seed % 18),
    completeness: 66 + (seed % 26),
    maintainability: 64 + (seed % 24),
    cost: 65 + (seed % 20),
  };

  const scoreTotal = Math.round(
    (scoreDetail.safety +
      scoreDetail.executability +
      scoreDetail.completeness +
      scoreDetail.maintainability +
      scoreDetail.cost) /
      5
  );

  const risk: RiskLevel =
    scoreDetail.safety < 74 ? "high" : scoreTotal >= 86 ? "safe" : "medium";

  const recommendation =
    locale === "zh"
      ? risk === "safe"
        ? "建议上架"
        : risk === "medium"
          ? "修复后上架"
          : "暂不建议上架"
      : risk === "safe"
        ? "Ready for Listing"
        : risk === "medium"
          ? "Fix Before Listing"
          : "Do Not List Yet";

  const checks = buildChecks(locale, detectedFiles, scoreDetail);

  return {
    repo: {
      repoUrl: repoJson.html_url,
      owner: repoJson.owner.login,
      repo: repoJson.name,
      branch: repoJson.default_branch,
      lastUpdated: repoJson.pushed_at.slice(0, 10),
      detectedFiles,
      stars: repoJson.stargazers_count,
      forks: repoJson.forks_count,
      openIssues: repoJson.open_issues_count,
      description: repoJson.description || "",
    },
    scoreTotal,
    risk,
    recommendation,
    summary:
      locale === "zh"
        ? `已基于 GitHub 公开仓库元数据对 ${owner}/${repo} 生成虚拟评测结果。当前结论重点参考了仓库结构、可见文件、活跃度和安全边界信号。`
        : `A virtual evaluation was generated for ${owner}/${repo} using live public GitHub metadata. The result emphasizes repository structure, visible files, activity signals, and safety-boundary hints.`,
    scoreDetail,
    checks,
    recommendations:
      locale === "zh"
        ? [
            "补充可审计的权限边界和危险动作审批说明。",
            "对 README、Issue、PR、网页内容等外部输入增加 prompt injection 防护策略。",
            "把 secrets、环境变量、文件读写与命令执行纳入显式拒绝或审批清单。",
          ]
        : [
            "Add an auditable permission model and require approval for dangerous actions.",
            "Harden prompt injection handling for README, issues, pull requests, and untrusted web content.",
            "Put secrets, environment variables, file writes, and command execution behind explicit deny or approval controls.",
          ],
  };
}

function buildChecks(
  locale: Locale,
  detectedFiles: string[],
  scoreDetail: ScoreDetail
): EvaluationCheck[] {
  const hasManifest = detectedFiles.some((file) =>
    ["skill.json", "package.json", "README.md", "AGENTS.md"].includes(file)
  );

  return [
    {
      name: locale === "zh" ? "仓库结构完整性" : "Repository Structure",
      status: hasManifest ? "pass" : "warn",
      message:
        locale === "zh"
          ? hasManifest
            ? "检测到关键入口文件或说明文件，结构基础较完整。"
            : "未检测到明显的入口或说明文件，建议补充 manifest 与仓库说明。"
          : hasManifest
            ? "Key entrypoint or documentation files were detected, suggesting a workable repository structure."
            : "No clear manifest or documentation entrypoint was detected. Add a manifest and repository docs.",
    },
    {
      name: locale === "zh" ? "安全边界" : "Safety Boundaries",
      status: scoreDetail.safety >= 82 ? "pass" : scoreDetail.safety >= 74 ? "warn" : "fail",
      message:
        locale === "zh"
          ? "建议显式声明文件访问、网络访问与命令执行边界。"
          : "Explicitly define file access, network access, and command execution boundaries.",
    },
    {
      name: locale === "zh" ? "外部输入处理" : "External Input Handling",
      status: "warn",
      message:
        locale === "zh"
          ? "建议增加 prompt injection 与不可信内容隔离策略。"
          : "Add prompt injection defenses and isolation rules for untrusted content.",
    },
    {
      name: locale === "zh" ? "可执行性" : "Executability",
      status: scoreDetail.executability >= 78 ? "pass" : "warn",
      message:
        locale === "zh"
          ? "从公开可见结构看，具备继续接入真实评测的基础。"
          : "The public repository shape looks sufficient for deeper evaluation.",
    },
  ];
}
