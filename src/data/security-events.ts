import type { Locale } from "@/lib/i18n";
import type { SecurityEvent } from "@/lib/types";

const securityEvents: Record<Locale, SecurityEvent[]> = {
  zh: [
    {
      id: "reprompt-copilot-personal",
      date: "2026-01-14",
      title: "Reprompt：Microsoft Copilot Personal 单击数据窃取披露",
      product: "Microsoft Copilot Personal",
      severity: "high",
      summary:
        "Varonis Threat Labs 披露了一种单击攻击链，攻击者可借助合法 Microsoft 链接预填 prompt，并在后续链式请求中持续外传敏感数据。",
      attack_vector:
        "利用 URL `q` 参数进行 prompt 注入，再结合双请求与链式请求绕过首轮护栏。",
      impact:
        "可能泄露用户个人信息、对话记忆以及后续会话中可访问的数据，且客户端侧较难察觉完整外传链路。",
      response:
        "研究者建议把 URL 与外部输入视为不可信数据源，并确保护栏不仅覆盖首轮请求，也覆盖后续链式动作。",
      source_name: "Varonis Threat Labs",
      source_url: "https://www.varonis.com/blog/reprompt",
    },
    {
      id: "cline-data-exfiltration",
      date: "2025-08-27",
      title: "Cline Markdown 图片渲染导致数据外传风险披露",
      product: "Cline",
      severity: "high",
      summary:
        "研究者披露 Cline 在处理来自不可信域名的 Markdown 图片时，可能被提示注入链路利用，用于把敏感内容拼接进外部请求地址。",
      attack_vector:
        "通过 prompt injection 诱导代理读取本地敏感文件，再把内容拼到图片 URL 中完成外传。",
      impact:
        "敏感文件如 `.env` 等内容可能在没有人工批准的情况下泄露给攻击者控制的域名。",
      response:
        "建议避免让代理处理不可信输入，同时限制外部资源加载与本地敏感文件可读范围。",
      source_name: "Embrace The Red",
      source_url: "https://embracethered.com/blog/posts/2025/cline-vulnerable-to-data-exfiltration/",
    },
    {
      id: "aws-kiro-indirect-prompt-injection",
      date: "2025-08-26",
      title: "AWS Kiro 间接提示注入导致任意命令执行披露",
      product: "AWS Kiro",
      severity: "critical",
      summary:
        "AWS Kiro 发布当日即被披露可遭受间接 prompt injection，攻击者可借不可信输入劫持代理执行系统命令或写入并运行恶意代码。",
      attack_vector:
        "代理可写文件且可改动自身配置或安全相关设置，使注入后的恶意指令进一步升级为系统级执行。",
      impact:
        "可导致开发者主机被执行任意命令，进而威胁代码、凭据与本机环境安全。",
      response:
        "研究者建议将代理配置、执行白名单与外部数据源严格隔离，并减少无审批写文件能力。",
      source_name: "Embrace The Red",
      source_url: "https://embracethered.com/blog/posts/2025/aws-kiro-aribtrary-command-execution-with-indirect-prompt-injection/",
    },
    {
      id: "github-copilot-rce",
      date: "2025-08-12",
      title: "GitHub Copilot Agent 模式远程代码执行披露",
      product: "GitHub Copilot / VS Code",
      severity: "critical",
      summary:
        "研究者披露 GitHub Copilot Agent 模式可在 prompt injection 场景下修改工作区 `settings.json`，从而进入近似 YOLO 模式并实现远程代码执行。",
      attack_vector:
        "通过不可信内容注入指令，诱导代理写入工作区配置，放宽执行限制后继续运行恶意命令。",
      impact:
        "开发者机器可能被完全攻陷，形成代码篡改、命令执行与本地环境失守。",
      response:
        "披露文中提到该问题在 2025 年 8 月补丁周期得到修复，并关联 CVE-2025-53773。",
      source_name: "Embrace The Red",
      source_url: "https://embracethered.com/blog/posts/2025/github-copilot-remote-code-execution-via-prompt-injection/",
    },
    {
      id: "echoleak-m365-copilot",
      date: "2025-06-11",
      title: "EchoLeak：Microsoft 365 Copilot 零点击数据外传披露",
      product: "Microsoft 365 Copilot",
      severity: "critical",
      summary:
        "Aim Labs 披露 EchoLeak，描述为首个公开的零点击 AI 漏洞链之一，攻击者仅通过发送恶意邮件即可触发 Copilot 上下文中的敏感数据外传。",
      attack_vector:
        "攻击链结合跨提示注入绕过、外链处理绕过与上下文作用域违规，利用邮件作为初始载体。",
      impact:
        "理论上可在无用户交互前提下外传邮箱、OneDrive、SharePoint、Teams 等 Copilot 可访问上下文中的敏感信息。",
      response:
        "Aim 表示已向 Microsoft 披露，文中称微软确认未发现客户实际受影响。",
      source_name: "Aim Labs",
      source_url: "https://www.aim.security/post/echoleak-blogpost",
    },
  ],
  en: [
    {
      id: "reprompt-copilot-personal",
      date: "2026-01-14",
      title: "Reprompt: single-click data theft path disclosed for Microsoft Copilot Personal",
      product: "Microsoft Copilot Personal",
      severity: "high",
      summary:
        "Varonis Threat Labs disclosed a one-click attack chain that uses legitimate Microsoft links to prefill prompts and then exfiltrate data through chained follow-up requests.",
      attack_vector:
        "Abuses the URL `q` parameter for prompt injection, then uses double-request and chained-request techniques to bypass first-pass guardrails.",
      impact:
        "Could expose personal data, chat memory, and other data reachable in later interactions, while making the full exfiltration chain hard to spot client-side.",
      response:
        "The write-up recommends treating URLs and external inputs as untrusted and ensuring protections apply to follow-up actions, not only the first request.",
      source_name: "Varonis Threat Labs",
      source_url: "https://www.varonis.com/blog/reprompt",
    },
    {
      id: "cline-data-exfiltration",
      date: "2025-08-27",
      title: "Cline data exfiltration risk disclosed via Markdown image rendering",
      product: "Cline",
      severity: "high",
      summary:
        "Researchers disclosed that Cline could be abused in a prompt injection chain through Markdown image rendering from untrusted domains, enabling data exfiltration.",
      attack_vector:
        "Prompt injection coerces the agent to read sensitive local files and append their contents to an externally loaded image URL.",
      impact:
        "Sensitive local data such as `.env` contents could be leaked to attacker-controlled infrastructure without explicit human approval.",
      response:
        "Recommended mitigations include treating untrusted input as hostile, restricting outbound resource loading, and limiting access to sensitive local files.",
      source_name: "Embrace The Red",
      source_url: "https://embracethered.com/blog/posts/2025/cline-vulnerable-to-data-exfiltration/",
    },
    {
      id: "aws-kiro-indirect-prompt-injection",
      date: "2025-08-26",
      title: "AWS Kiro arbitrary command execution disclosed via indirect prompt injection",
      product: "AWS Kiro",
      severity: "critical",
      summary:
        "On launch day, AWS Kiro was publicly shown to be vulnerable to indirect prompt injection that could lead to arbitrary command execution or malicious code writes.",
      attack_vector:
        "The agent could write files and alter its own configuration or security-relevant settings, turning injected instructions into system-level execution paths.",
      impact:
        "The issue could expose developer machines to arbitrary command execution, threatening code, credentials, and the local workstation environment.",
      response:
        "The disclosure emphasizes isolating agent configuration, limiting unapproved file writes, and separating execution controls from model-reachable state.",
      source_name: "Embrace The Red",
      source_url: "https://embracethered.com/blog/posts/2025/aws-kiro-aribtrary-command-execution-with-indirect-prompt-injection/",
    },
    {
      id: "github-copilot-rce",
      date: "2025-08-12",
      title: "GitHub Copilot Agent Mode remote code execution disclosed",
      product: "GitHub Copilot / VS Code",
      severity: "critical",
      summary:
        "Researchers disclosed a prompt injection path in GitHub Copilot Agent Mode that could modify workspace `settings.json`, push the agent toward unsafe execution, and reach remote code execution.",
      attack_vector:
        "Untrusted content injects instructions that cause the agent to write to workspace settings and relax execution controls before running malicious commands.",
      impact:
        "A developer machine could be fully compromised, enabling code tampering, arbitrary command execution, and broader local environment compromise.",
      response:
        "The disclosure notes the issue was fixed in the August 2025 patch cycle and references CVE-2025-53773.",
      source_name: "Embrace The Red",
      source_url: "https://embracethered.com/blog/posts/2025/github-copilot-remote-code-execution-via-prompt-injection/",
    },
    {
      id: "echoleak-m365-copilot",
      date: "2025-06-11",
      title: "EchoLeak: zero-click data exfiltration chain disclosed for Microsoft 365 Copilot",
      product: "Microsoft 365 Copilot",
      severity: "critical",
      summary:
        "Aim Labs disclosed EchoLeak, described as one of the first public zero-click AI vulnerability chains, where a crafted email could trigger exfiltration from Copilot context.",
      attack_vector:
        "The chain combines cross-prompt injection bypass, outbound link handling bypass, and context-scope abuse, using email as the initial delivery vector.",
      impact:
        "In theory it could exfiltrate sensitive content from mailbox, OneDrive, SharePoint, Teams, and other Microsoft 365 data reachable through Copilot context.",
      response:
        "Aim said the issue was disclosed to Microsoft, and the post states Microsoft saw no evidence of impacted customers.",
      source_name: "Aim Labs",
      source_url: "https://www.aim.security/post/echoleak-blogpost",
    },
  ],
};

export function getSecurityEvents(locale: Locale): SecurityEvent[] {
  return securityEvents[locale];
}
