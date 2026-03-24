import "server-only";
import type { Locale } from "@/lib/i18n";

const dictionaries = {
  en: () => import("./en.json").then((m) => m.default),
  zh: () => import("./zh.json").then((m) => m.default),
};

export type Dictionary = Awaited<ReturnType<(typeof dictionaries)["en"]>>;

export const getDictionary = async (locale: Locale): Promise<Dictionary> =>
  dictionaries[locale]();
