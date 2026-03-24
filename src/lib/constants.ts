import type { Locale } from "./i18n";
import type { DimensionDef, DimensionKey, RiskLevel, SortOption, ScoreDetailKey } from "./types";

export const DIMENSIONS: DimensionDef[] = [
  {
    key: "industry",
    label: "Industry",
    tags: ["saas", "ecommerce", "finance", "education", "healthcare", "gaming", "ai"],
  },
  {
    key: "role",
    label: "Role",
    tags: [
      "marketing", "seo", "sales", "hr", "admin",
      "developer", "data", "support",
      "product", "design", "finance_role", "legal", "ops",
    ],
  },
  {
    key: "capability",
    label: "Capability",
    tags: [
      "automation", "analysis", "generation",
      "execution", "integration",
      "scraping", "workflow", "monitoring",
    ],
  },
  {
    key: "use_case",
    label: "Use Case",
    tags: ["ads", "content", "customer_support", "recruiting", "reporting", "growth"],
  },
  {
    key: "tech_stack",
    label: "Tech Stack",
    tags: ["openai", "browser", "python", "api"],
  },
];

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "score", label: "Score" },
  { value: "installs", label: "Installs" },
  { value: "newest", label: "Newest" },
  { value: "success_rate", label: "Success Rate" },
];

export const RISK_LEVELS = ["safe", "medium", "high"] as const;

export const ITEMS_PER_GROUP = 5;

const DIMENSION_LABELS: Record<Locale, Record<DimensionKey, string>> = {
  en: {
    industry: "Industry",
    role: "Role",
    capability: "Capability",
    use_case: "Use Case",
    tech_stack: "Tech Stack",
  },
  zh: {
    industry: "行业",
    role: "角色",
    capability: "能力",
    use_case: "使用场景",
    tech_stack: "技术栈",
  },
};

const TAG_LABELS: Record<Locale, Record<string, string>> = {
  en: {
    saas: "SaaS",
    ecommerce: "Ecommerce",
    finance: "Finance",
    education: "Education",
    healthcare: "Healthcare",
    gaming: "Gaming",
    ai: "AI",
    marketing: "Marketing",
    seo: "SEO",
    sales: "Sales",
    hr: "HR",
    admin: "Admin",
    developer: "Developer",
    data: "Data",
    support: "Support",
    product: "Product",
    design: "Design",
    finance_role: "Finance",
    legal: "Legal",
    ops: "Operations",
    automation: "Automation",
    analysis: "Analysis",
    generation: "Generation",
    execution: "Execution",
    integration: "Integration",
    scraping: "Scraping",
    workflow: "Workflow",
    monitoring: "Monitoring",
    ads: "Ads",
    content: "Content",
    customer_support: "Customer Support",
    recruiting: "Recruiting",
    reporting: "Reporting",
    growth: "Growth",
    openai: "OpenAI",
    browser: "Browser",
    python: "Python",
    api: "API",
    safe: "Safe",
    medium: "Medium",
    high: "High",
  },
  zh: {
    saas: "SaaS",
    ecommerce: "电商",
    finance: "金融",
    education: "教育",
    healthcare: "医疗",
    gaming: "游戏",
    ai: "AI",
    marketing: "市场营销",
    seo: "SEO",
    sales: "销售",
    hr: "人力资源",
    admin: "行政",
    developer: "开发",
    data: "数据",
    support: "客服支持",
    product: "产品",
    design: "设计",
    finance_role: "财务",
    legal: "法务",
    ops: "运营",
    automation: "自动化",
    analysis: "分析",
    generation: "生成",
    execution: "执行",
    integration: "集成",
    scraping: "抓取",
    workflow: "工作流",
    monitoring: "监控",
    ads: "广告",
    content: "内容",
    customer_support: "客户支持",
    recruiting: "招聘",
    reporting: "报告",
    growth: "增长",
    openai: "OpenAI",
    browser: "浏览器",
    python: "Python",
    api: "API",
    safe: "低风险",
    medium: "中风险",
    high: "高风险",
  },
};

const SORT_LABELS: Record<Locale, Record<SortOption, string>> = {
  en: {
    score: "Score",
    installs: "Installs",
    newest: "Newest",
    success_rate: "Success Rate",
  },
  zh: {
    score: "评分",
    installs: "安装量",
    newest: "最新",
    success_rate: "成功率",
  },
};

const SCORE_DETAIL_LABELS: Record<Locale, Record<ScoreDetailKey, string>> = {
  en: {
    safety: "Safety",
    executability: "Executability",
    completeness: "Completeness",
    maintainability: "Maintainability",
    cost: "Cost",
  },
  zh: {
    safety: "安全性",
    executability: "可执行性",
    completeness: "完整度",
    maintainability: "可维护性",
    cost: "成本",
  },
};

export function getDimensions(locale: Locale): DimensionDef[] {
  return DIMENSIONS.map((dimension) => ({
    ...dimension,
    label: DIMENSION_LABELS[locale][dimension.key],
  }));
}

export function getDimensionLabel(locale: Locale, key: DimensionKey): string {
  return DIMENSION_LABELS[locale][key];
}

export function getTagLabel(locale: Locale, value: string): string {
  return TAG_LABELS[locale][value] || TAG_LABELS.en[value] || value;
}

export function getSortOptions(locale: Locale): { value: SortOption; label: string }[] {
  return SORT_OPTIONS.map((option) => ({
    value: option.value,
    label: SORT_LABELS[locale][option.value],
  }));
}

export function getRiskLabel(locale: Locale, value: RiskLevel): string {
  return TAG_LABELS[locale][value];
}

export function getScoreDetailLabel(locale: Locale, key: ScoreDetailKey): string {
  return SCORE_DETAIL_LABELS[locale][key];
}
