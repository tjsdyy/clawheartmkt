// ── Skill ──
export interface ScoreDetail {
  safety: number;
  executability: number;
  completeness: number;
  maintainability: number;
  cost: number;
}

export interface ClientSupport {
  client: string;
  compatible: boolean;
  adapter?: string;
}

export interface Taxonomy {
  industry: string[];
  role: string[];
  capability: string[];
  use_case: string[];
  tech_stack: string[];
  risk_level: "safe" | "medium" | "high";
}

export interface Manifest {
  trigger: string[];
  tools: string[];
  parameters: Record<string, string>;
}

export interface EvaluationCheck {
  name: string;
  status: "pass" | "warn" | "fail";
  message: string;
}

export interface Skill {
  id: string;
  name: string;
  version: string;
  description: string;
  long_description: string;
  author: string;
  repo_url: string;
  installs: number;
  success_rate: number;
  created_at: string;
  updated_at: string;
  score_total: number;
  score_detail: ScoreDetail;
  taxonomy: Taxonomy;
  manifest: Manifest;
  client_support: ClientSupport[];
  related_skills: string[];
  similar_skills: string[];
  dependencies: string[];
  evaluation_checks: EvaluationCheck[];
}

export type ScoreDetailKey = keyof ScoreDetail;

// ── Package ──
export interface PackageSkill {
  id: string;
  order: number;
}

export interface Package {
  id: string;
  name: string;
  description: string;
  long_description: string;
  tags: string[];
  skills: PackageSkill[];
  avg_score: number;
  installs: number;
  author: string;
  created_at: string;
  workflow: string[];
}

export interface SecurityEvent {
  id: string;
  date: string;
  title: string;
  product: string;
  severity: "critical" | "high" | "medium";
  summary: string;
  attack_vector: string;
  impact: string;
  response: string;
  source_name: string;
  source_url: string;
}

export interface SkillsRepoSnapshot {
  repoUrl: string;
  owner: string;
  repo: string;
  branch: string;
  lastUpdated: string;
  detectedFiles: string[];
  stars: number;
  forks: number;
  openIssues: number;
  description: string;
}

export interface SkillsEvaluationResult {
  repo: SkillsRepoSnapshot;
  scoreTotal: number;
  risk: RiskLevel;
  recommendation: string;
  summary: string;
  scoreDetail: ScoreDetail;
  checks: EvaluationCheck[];
  recommendations: string[];
}

// ── Taxonomy Definition ──
export interface DimensionDef {
  key: keyof Omit<Taxonomy, "risk_level">;
  label: string;
  tags: string[];
}

export type RiskLevel = "safe" | "medium" | "high";

export type SortOption = "score" | "installs" | "newest" | "success_rate";

export type DimensionKey = "industry" | "role" | "capability" | "use_case" | "tech_stack";

// ── Aggregation ──
export interface AggregatedGroup {
  tag: string;
  skills: Skill[];
  total: number;
}
