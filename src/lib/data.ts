import packagesEnData from "@/data/packages.en.json";
import packagesZhData from "@/data/packages.zh.json";
import skillsEnData from "@/data/skills.en.json";
import skillsZhData from "@/data/skills.zh.json";
import type { Locale } from "./i18n";
import type { Skill, Package, DimensionKey, SortOption, AggregatedGroup } from "./types";
import { DIMENSIONS } from "./constants";

// Lazy-loaded data cache
let _skills: Record<Locale, Skill[]> | null = null;
let _packages: Record<Locale, Package[]> | null = null;

function loadSkills(locale: Locale): Skill[] {
  if (!_skills) {
    _skills = {
      en: skillsEnData as unknown as Skill[],
      zh: skillsZhData as unknown as Skill[],
    };
  }
  return _skills[locale];
}

function loadPackages(locale: Locale): Package[] {
  if (!_packages) {
    _packages = {
      en: packagesEnData as unknown as Package[],
      zh: packagesZhData as unknown as Package[],
    };
  }
  return _packages[locale];
}

// ── Skills ──

export function getAllSkills(locale: Locale = "en"): Skill[] {
  return loadSkills(locale);
}

export function getSkillById(id: string, locale: Locale = "en"): Skill | undefined {
  return loadSkills(locale).find((s) => s.id === id);
}

export function getSkillsByIds(ids: string[], locale: Locale = "en"): Skill[] {
  const skills = loadSkills(locale);
  return ids.map((id) => skills.find((s) => s.id === id)).filter(Boolean) as Skill[];
}

export function searchSkills(query: string, locale: Locale = "en"): Skill[] {
  const q = query.toLowerCase();
  return loadSkills(locale).filter(
    (s) =>
      s.name.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      s.id.toLowerCase().includes(q) ||
      s.taxonomy.industry.some((t) => t.includes(q)) ||
      s.taxonomy.role.some((t) => t.includes(q)) ||
      s.taxonomy.capability.some((t) => t.includes(q))
  );
}

export function filterSkills(
  params: Record<string, string | string[]>,
  locale: Locale = "en"
): Skill[] {
  let skills = loadSkills(locale);

  // Filter by each taxonomy dimension
  for (const dim of DIMENSIONS) {
    const values = normalizeParam(params[dim.key]);
    if (values.length > 0) {
      skills = skills.filter((s) =>
        values.some((v) => s.taxonomy[dim.key].includes(v))
      );
    }
  }

  // Filter by risk level
  const riskValues = normalizeParam(params["risk_level"]);
  if (riskValues.length > 0) {
    skills = skills.filter((s) => riskValues.includes(s.taxonomy.risk_level));
  }

  return skills;
}

export function sortSkills(skills: Skill[], sort: SortOption = "score"): Skill[] {
  const sorted = [...skills];
  switch (sort) {
    case "score":
      return sorted.sort((a, b) => b.score_total - a.score_total);
    case "installs":
      return sorted.sort((a, b) => b.installs - a.installs);
    case "newest":
      return sorted.sort(
        (a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
      );
    case "success_rate":
      return sorted.sort((a, b) => b.success_rate - a.success_rate);
    default:
      return sorted;
  }
}

export function aggregateByDimension(
  locale: Locale,
  dimension: DimensionKey,
  limitPerTag?: number
): AggregatedGroup[] {
  const skills = loadSkills(locale);
  const dim = DIMENSIONS.find((d) => d.key === dimension);
  if (!dim) return [];

  return dim.tags.map((tag) => {
    const matching = skills
      .filter((s) => s.taxonomy[dimension].includes(tag))
      .sort((a, b) => b.score_total - a.score_total);

    return {
      tag,
      skills: limitPerTag ? matching.slice(0, limitPerTag) : matching,
      total: matching.length,
    };
  }).filter((g) => g.total > 0);
}

// ── Packages ──

export function getAllPackages(locale: Locale = "en"): Package[] {
  return loadPackages(locale);
}

export function getPackageById(id: string, locale: Locale = "en"): Package | undefined {
  return loadPackages(locale).find((p) => p.id === id);
}

export function filterPackages(locale: Locale = "en", tag?: string): Package[] {
  const packages = loadPackages(locale);
  if (!tag) return packages;
  return packages.filter((p) => p.tags.includes(tag));
}

// ── Helpers ──

function normalizeParam(value: string | string[] | undefined): string[] {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  return [value];
}
