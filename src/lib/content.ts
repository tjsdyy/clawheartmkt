import type { Locale } from "./i18n";
import type { Package, Skill } from "./types";
import { getTagLabel } from "./constants";

type SkillRecord = Record<Locale, Skill[]>;
type PackageRecord = Record<Locale, Package[]>;

export function getLocalizedSkills(
  locale: Locale,
  skills: SkillRecord | Skill[]
): Skill[] {
  return Array.isArray(skills) ? skills : skills[locale];
}

export function getLocalizedPackages(
  locale: Locale,
  packages: PackageRecord | Package[]
): Package[] {
  return Array.isArray(packages) ? packages : packages[locale];
}

export function localizeWorkflowStep(locale: Locale, step: string): string {
  return getTagLabel(locale, step) || step;
}
