import fs from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const dataDir = path.join(root, "src/data");

const phraseReplacements = [
  ["AI Customer Support Pack", "AI 客户支持包"],
  ["Smart Hiring Pipeline", "智能招聘流程"],
  ["Data Insights Bundle", "数据洞察套装"],
  ["Content Factory", "内容工厂"],
  ["DevOps Toolkit", "DevOps 工具包"],
  ["Sales Accelerator", "销售加速器"],
  ["SEO Growth Suite", "SEO 增长套件"],
  ["Complete SEO automation workflow", "完整的 SEO 自动化工作流"],
  ["Automate support with AI agents", "使用 AI 智能体自动化客服支持"],
  ["End-to-end recruiting automation", "端到端招聘自动化"],
  ["Comprehensive data analysis toolkit", "综合数据分析工具集"],
  ["AI-powered content production line", "AI 驱动的内容生产线"],
  ["Developer productivity automation", "开发者生产力自动化"],
  ["Boost sales with AI", "用 AI 提升销售效率"],
  ["SEO Analyzer", "SEO 分析器"],
  ["Ads Optimizer", "广告优化器"],
  ["Content Generator", "内容生成器"],
  ["Performs comprehensive", "执行全面的"],
  ["Optimizes", "优化"],
  ["Generates", "生成"],
  ["Complete", "完整"],
  ["Comprehensive", "综合"],
  ["Transform", "重塑"],
  ["Streamline", "优化"],
  ["Turn raw data into actionable insights with minimal effort.", "以更低成本将原始数据转化为可执行洞察。"],
  ["Produce and distribute content at scale with a fully automated pipeline.", "通过全自动流水线大规模生产并分发内容。"],
  ["Supercharge your development workflow with AI-powered DevOps automation.", "通过 AI 驱动的 DevOps 自动化提升研发效率。"],
  ["Accelerate your sales pipeline from lead qualification to deal closure.", "从线索筛选到成交全流程加速销售管道。"],
  ["Automate your entire SEO pipeline from keyword research to content optimization.", "从关键词研究到内容优化，自动化整个 SEO 流程。"],
  ["Transform your customer support workflow with intelligent automation.", "用智能自动化重塑客户支持流程。"],
  ["Streamline your entire hiring process from resume screening to interview scheduling.", "从简历筛选到面试排期，优化整个招聘流程。"],
  ["The marketplace for intelligent automation.", "智能自动化技能市场。"],
  ["Perform", "执行"],
  ["Analyzes", "分析"],
  ["identifying", "识别"],
  ["technical issues", "技术问题"],
  ["content gaps", "内容缺口"],
  ["ranking opportunities", "排名机会"],
  ["campaigns", "广告活动"],
  ["blog posts", "博客文章"],
  ["social media", "社交媒体"],
  ["marketing content", "营销内容"],
  ["using AI", "使用 AI"],
  ["with brand voice customization", "支持品牌语调定制"],
  ["successfully", "成功"],
  ["Supports", "支持"],
  ["Automatically", "自动"],
  ["workflow", "工作流"],
  ["pipeline", "流程"],
  ["automation", "自动化"],
  ["analysis", "分析"],
  ["monitoring", "监控"],
  ["report", "报告"],
  ["reports", "报告"],
  ["dashboard", "看板"],
  ["customer", "客户"],
  ["sales", "销售"],
  ["content", "内容"],
  ["growth", "增长"],
  ["optimization", "优化"],
  ["generate", "生成"],
  ["generated", "生成"],
  ["high-quality", "高质量"],
  ["brand voice", "品牌语调"],
  ["automation.", "自动化。"],
  ["automation", "自动化"],
  ["analysis.", "分析。"],
  ["insights", "洞察"],
  ["reports.", "报告。"],
  ["skills", "技能"],
  ["skill", "技能"],
  ["installs", "安装量"],
  ["author", "作者"],
  ["priority", "优先级"],
  ["query", "查询"],
  ["queries", "查询"],
  ["human agent", "人工坐席"],
  ["real-time", "实时"],
  ["production", "生产环境"],
];

const tokenMap = new Map([
  ["seo", "SEO"],
  ["analyzer", "分析器"],
  ["optimizer", "优化器"],
  ["generator", "生成器"],
  ["suite", "套件"],
  ["pack", "组合包"],
  ["pipeline", "流程"],
  ["bundle", "套装"],
  ["factory", "工厂"],
  ["toolkit", "工具包"],
  ["accelerator", "加速器"],
  ["tracker", "追踪器"],
  ["builder", "构建器"],
  ["engine", "引擎"],
  ["monitor", "监控器"],
  ["reviewer", "审查器"],
  ["hunter", "探测器"],
  ["router", "路由器"],
  ["scraper", "抓取器"],
  ["assistant", "助手"],
  ["manager", "管理器"],
  ["listener", "监听器"],
  ["voice", "语调"],
  ["brand", "品牌"],
  ["keyword", "关键词"],
  ["conversion", "转化"],
  ["support", "支持"],
  ["customer", "客户"],
  ["content", "内容"],
  ["data", "数据"],
  ["smart", "智能"],
  ["ads", "广告"],
]);

function translateText(input) {
  let output = input;

  for (const [source, target] of phraseReplacements) {
    output = output.replaceAll(source, target);
  }

  return output;
}

function translateTitle(input) {
  return input
    .split(/([ -])/)
    .map((part) => tokenMap.get(part.toLowerCase()) || translateText(part))
    .join("");
}

function translateArray(values) {
  return values.map((value) => translateText(value));
}

function translateSkill(skill) {
  return {
    ...skill,
    name: translateTitle(skill.name),
    description: translateText(skill.description),
    long_description: translateText(skill.long_description),
    manifest: {
      ...skill.manifest,
      trigger: translateArray(skill.manifest.trigger),
      parameters: Object.fromEntries(
        Object.entries(skill.manifest.parameters).map(([key, value]) => [
          key,
          translateText(value),
        ])
      ),
    },
    evaluation_checks: skill.evaluation_checks.map((check) => ({
      ...check,
      name: translateText(check.name),
      message: translateText(check.message),
    })),
  };
}

function translatePackage(pkg) {
  return {
    ...pkg,
    name: translateTitle(pkg.name),
    description: translateText(pkg.description),
    long_description: translateText(pkg.long_description),
  };
}

async function main() {
  const skills = JSON.parse(await fs.readFile(path.join(dataDir, "skills.en.json"), "utf8"));
  const packages = JSON.parse(await fs.readFile(path.join(dataDir, "packages.en.json"), "utf8"));

  await fs.writeFile(
    path.join(dataDir, "skills.zh.json"),
    `${JSON.stringify(skills.map(translateSkill), null, 2)}\n`
  );
  await fs.writeFile(
    path.join(dataDir, "packages.zh.json"),
    `${JSON.stringify(packages.map(translatePackage), null, 2)}\n`
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
