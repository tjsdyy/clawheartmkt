# OpenClaw Skills Marketplace — PRD + UI（v2）

> 目标：构建一个“AI Agent 技能操作系统级分发平台”（Marketplace + Evaluation + Multi-Client Runtime）

***

# 一、产品定位

- 不是简单插件市场
- 是：App Store + HuggingFace + Serverless Skills

核心能力：

1. Skills 分发（发现 / 搜索 / 安装）
2. 质量评测（自动 + 用户 + 行为）
3. 多客户端运行适配

***

# 二、核心模块

## 2.1 分类体系（Taxonomy）

### 设计原则

- 多维标签（非单分类）
- 可扩展
- 可计算（推荐/排序）

### 分类维度

#### Industry

- saas, ecommerce, finance, education, healthcare, gaming, ai

#### Role（职能）

- marketing, seo, sales, hr, admin
- developer, data, support
- product, design, finance, legal, ops

#### Capability（能力）

- automation, analysis, generation
- execution, integration
- scraping, workflow, monitoring

#### Use Case（业务场景）

- ads, content, customer_support
- recruiting, reporting, growth

#### Tech Stack

- openai, browser, python, api

#### Risk Level

- safe, medium, high

### 数据结构

````
{
  "industry": ["saas"],
  "role": ["marketing","seo"],
  "capability": ["analysis","automation"],
  "use_case": ["ads"],
  "tech_stack": ["openai","browser"],
  "risk_level": "medium"
}

````

***

## 2.2 评测体系（Evaluation）

### 五维评分

- Safety
- Executability
- Completeness
- Maintainability
- Cost

### Score结构

````
{
  "score_total": 92,
  "score_detail": {
    "safety": 90,
    "executability": 95,
    "completeness": 80,
    "maintainability": 70,
    "cost": 78
  }
}

````

### Evaluate CLI

````
claw skill evaluate <skill-id>

````

输出：

- 安全检查
- 执行测试
- 成本分析
- 依赖检查
- 客户端兼容性

***

## 2.3 多客户端适配

### 问题

不同 OpenClaw 客户端不兼容

### 解决方案：Runtime Adapter

````
{
  "client_support": [
    {"client":"cli","compatible":true},
    {"client":"web","compatible":true},
    {"client":"claw123","compatible":true,"adapter":"browser"}
  ]
}

````

***

# 三、核心数据模型

## Skill 主表

````
{
  "id": "seo-analyzer",
  "name": "SEO Analyzer",
  "version": "1.2.0",
  "description": "...",
  "author": "xxx",
  "repo_url": "...",
  "installs": 12000,
  "success_rate": 0.87
}

````

## Manifest

````
{
  "trigger": ["seo analyze"],
  "tools": ["browser"],
  "parameters": {}
}

````

## 推荐关系

````
{
  "related_skills": ["ads-optimizer"],
  "similar_skills": ["seo-analyzer-v1"],
  "dependencies": ["browser-automation"]
}

````

***

# 四、UI设计（ASCII Wireframe）

***

## 4.1 首页（Marketplace - 分类聚合页）

> 设计目标：参考 claw123，做“分类驱动的发现页”，而不是直接 list

````
┌──────────────────────────────────────────────────────────────┐
│ 🧠 OpenClaw Skills                                           │
│ Search: [ SEO / HR / automation ... ]                        │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│ ┌──────────────┐  ┌────────────────────────────────────────┐ │
│ │ 分类维度      │  │ 分类内容（按 Tag 聚合展示）              │ │
│ ├──────────────┤  ├────────────────────────────────────────┤ │
│ │ Industry     │  │ 🔹 SaaS                                 │ │
│ │ Role         │  │ ─────────────────────────────          │ │
│ │ Capability   │  │ SEO Analyzer        ⚡92                │ │
│ │ Use Case     │  │ Ads Optimizer       ⚡91                │ │
│ │ Tech Stack   │  │ Content Generator   ⚡88                │ │
│ │ Risk         │  │ ... (Top 20)                          │ │
│ │              │  │ [ More → ]                            │ │
│ │              │  │                                       │ │
│ │              │  │ 🔹 Ecommerce                           │ │
│ │              │  │ ─────────────────────────────          │ │
│ │              │  │ Product Analyzer    ⚡90                │ │
│ │              │  │ Review Scraper      ⚡87                │ │
│ │              │  │ ...                                    │ │
│ │              │  │ [ More → ]                            │ │
│ │              │  │                                       │ │
│ │              │  │ 🔹 AI                                  │ │
│ │              │  │ ─────────────────────────────          │ │
│ │              │  │ Prompt Optimizer    ⚡93                │ │
│ │              │  │ Agent Builder       ⚡89                │ │
│ │              │  │ ...                                    │ │
│ │              │  │ [ More → ]                            │ │
│ └──────────────┘  └────────────────────────────────────────┘ │
│                                                              │
└──────────────────────────────────────────────────────────────┘

````

### 交互逻辑

- 左侧：选择分类维度（Industry / Role / Capability 等）
- 右侧：

  - 按该维度下的 **tag 分组展示**
  - 每个 tag 展示 Top N（默认20）
  - 点击 More → 跳转二级列表页（自动带筛选条件）


***

## 4.1.1 二级页面（Skills List）

> 原 list 页面下沉为二级页（带筛选状态）

````
┌──────────────────────────────────────────────┐
│ ← Back  Industry / SaaS                      │
├──────────────────────────────────────────────┤
│ Filters                                     │
│ Role: [Marketing][SEO]                       │
│ Capability: [Automation][Analysis]           │
│ Risk: [Safe][Medium][High]                   │
├──────────────────────────────────────────────┤
│ Sort: [Score ▼] [Installs] [Newest]          │
├──────────────────────────────────────────────┤
│ Skill Card                                  │
│ SEO Analyzer  ⚡92  ⭐4.7                     │
│ Ads Optimizer ⚡91                           │
│ ...                                          │
└──────────────────────────────────────────────┘

````

### 路由设计（重要）

````
/skills                 → 首页（分类聚合）
/skills?industry=saas   → 二级列表页（自动筛选）

````

***

***

## 4.2 Skill详情页

````
┌──────────────────────────────────────────────┐
│ SEO Analyzer v2  ⚡92 ⭐4.7                  │
│ [Install] [Run Demo]                         │
├──────────────────────────────────────────────┤
│ Evaluation                                  │
│ Safety ████████                             │
│ Execution ██████████                        │
├──────────────────────────────────────────────┤
│ Client Support                              │
│ CLI ✔ Web ✔ Claw123 ✔                      │
├──────────────────────────────────────────────┤
│ Risk: Medium                                │
│ Requires: Browser, OpenAI                   │
├──────────────────────────────────────────────┤
│ Metadata                                    │
│ Role: Marketing                             │
│ Capability: Analysis                        │
│ Use Case: Ads                               │
├──────────────────────────────────────────────┤
│ Recommended                                 │
│ Related: Ads Optimizer                      │
│ Similar: SEO Analyzer v1                    │
│ Dependencies: Keyword Scraper               │
└──────────────────────────────────────────────┘

````

***

## 4.3 Evaluate页面

````
┌──────────────────────────────────────────────┐
│ Skill Evaluation                            │
│ claw skill evaluate seo-analyzer            │
├──────────────────────────────────────────────┤
│ ✔ Safety PASS                               │
│ ✔ Execution PASS                            │
│ ⚠ Cost HIGH                                 │
│ ✔ Dependency OK                             │
├──────────────────────────────────────────────┤
│ Score: ⚡91                                  │
│ [Re-run] [Logs]                             │
└──────────────────────────────────────────────┘

````

***

# 五、排序算法

````
rank_score =
0.3 * score
+ 0.2 * installs
+ 0.2 * success_rate
+ 0.2 * freshness
+ 0.1 * safety

````

***

# 六、关键产品原则

1. 分类 = 搜索护城河
2. Score = 信任基础
3. Client = 可用性核心
4. 推荐系统 = 增长引擎

***

# 七、后续扩展（可选）

- 云执行（Serverless Skills）
- Skill Workflow（组合技能）
- 自动生成 Skill

***

***

# 八、首页聚合接口设计（关键支撑）

## API: 分类聚合查询

````
GET /api/skills/aggregate

````

### 请求参数

````
{
  "dimension": "industry",
  "limit_per_tag": 20
}

````

### 返回结构

````
{
  "dimension": "industry",
  "groups": [
    {
      "tag": "saas",
      "skills": [
        {"id":"seo-analyzer","score":92},
        {"id":"ads-optimizer","score":91}
      ],
      "total": 1240
    }
  ]
}

````

***

# 九、关键设计升级总结

1. 首页 = 分类聚合（不是列表）
2. 列表页 = 二级页（带筛选）
3. Tag = 一级入口（不是 filter 附属）
4. More → = 核心转化路径

***

# 十、Skills Package（技能组合页）

> 设计目标：提供“场景级解决方案”，将多个 skills 打包成可直接使用的能力组合（类似 solution / workflow）

***

## 10.1 页面定位

- 一级入口页面（与 Skills 并列）
- 面向：非技术用户 / 业务用户
- 核心价值：

  - 降低选择成本
  - 提供最佳实践
  - 提高转化（install 多个 skills）


***

## 10.2 首页（Skills Package 列表页）

````
┌──────────────────────────────────────────────┐
│ 🧩 Skill Packages                            │
│ "Ready-to-use skill combinations for tasks" │
├──────────────────────────────────────────────┤
│ Tags                                         │
│ [SEO][Ads][Content][Recruiting][Automation]  │
│ [Customer Support][Data][Growth]             │
├──────────────────────────────────────────────┤
│                                              │
│ ┌────────────────────────────────────────┐   │
│ │ 📦 SEO Growth Suite                    │   │
│ │ "All-in-one SEO automation toolkit"  │   │
│ │ Skills: 5   ⚡ Avg Score: 90           │   │
│ │ Tags: SEO · Marketing                 │   │
│ │ [View Details]                        │   │
│ └────────────────────────────────────────┘   │
│                                              │
│ ┌────────────────────────────────────────┐   │
│ │ 📦 AI Customer Support Pack            │   │
│ │ "Automate support with AI agents"     │   │
│ │ Skills: 4   ⚡ Avg Score: 88           │   │
│ │ Tags: Support · Automation            │   │
│ │ [View Details]                        │   │
│ └────────────────────────────────────────┘   │
│                                              │
└──────────────────────────────────────────────┘

````

### 交互逻辑

- 顶部：简单标签筛选（轻量，不做复杂 filter）
- 下方：卡片列表
- 点击卡片 → 进入详情页

***

## 10.3 Package 详情页

````
┌──────────────────────────────────────────────┐
│ 📦 SEO Growth Suite                         │
│ "Complete SEO automation workflow"         │
│                                              │
│ [ Install All ]   [ Run Demo ]               │
├──────────────────────────────────────────────┤
│ 📖 Scenario Description                     │
│                                              │
│ This package helps you:                     │
│ - Analyze SEO                               │
│ - Generate content                          │
│ - Optimize keywords                         │
│                                              │
├──────────────────────────────────────────────┤
│ 🧩 Included Skills                          │
│                                              │
│ 1. SEO Analyzer        ⚡92                  │
│ 2. Keyword Scraper     ⚡89                  │
│ 3. Content Generator   ⚡88                  │
│ 4. Ads Optimizer       ⚡91                  │
│                                              │
│ [ Install Individually ]                    │
├──────────────────────────────────────────────┤
│ 🔗 Workflow (Optional)                      │
│                                              │
│ Keyword Scraper → SEO Analyzer → Content    │
│                                              │
├──────────────────────────────────────────────┤
│ 🏷 Tags                                     │
│ SEO · Marketing · Growth                    │
│                                              │
└──────────────────────────────────────────────┘

````

***

## 10.4 数据结构

````
{
  "id": "seo-growth-suite",
  "name": "SEO Growth Suite",
  "description": "Complete SEO automation workflow",
  "tags": ["seo","marketing"],
  "skills": [
    {"id":"seo-analyzer","order":1},
    {"id":"keyword-scraper","order":2},
    {"id":"content-generator","order":3}
  ],
  "avg_score": 90
}

````

***

## 10.5 API设计

### 获取 package 列表

````
GET /api/packages

````

### 获取 package 详情

````
GET /api/packages/:id

````

***

## 10.6 路由设计

````
/packages                → package 首页
/packages/:id           → package 详情页

````

***

## 10.7 产品价值（关键）

1. 提供“解决方案”而不是单一 skill
2. 提升新用户转化率
3. 支撑未来：

   - workflow builder
   - 自动推荐 skill 组合


***

# END