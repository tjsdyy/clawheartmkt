export const locales = ["en", "zh"] as const;
export const defaultLocale = "en" as const;
export type Locale = (typeof locales)[number];

export const localeOptions: Array<{ value: Locale; label: string }> = [
  { value: "en", label: "English" },
  { value: "zh", label: "中文" },
];

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function getLocalePrefix(locale: Locale): string {
  return locale === defaultLocale ? "" : `/${locale}`;
}

export function localizePath(locale: Locale, pathname: string): string {
  const normalizedPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const prefix = getLocalePrefix(locale);

  if (normalizedPath === "/") {
    return prefix || "/";
  }

  return `${prefix}${normalizedPath}`;
}

export function stripLocalePrefix(pathname: string): string {
  for (const locale of locales) {
    if (pathname === `/${locale}`) {
      return "/";
    }

    if (pathname.startsWith(`/${locale}/`)) {
      return pathname.slice(locale.length + 1) || "/";
    }
  }

  return pathname || "/";
}

export function getLocaleAlternates(pathname: string): {
  canonical: string;
  languages: Record<Locale, string>;
} {
  const barePath = stripLocalePrefix(pathname);

  return {
    canonical: localizePath(defaultLocale, barePath),
    languages: {
      en: localizePath("en", barePath),
      zh: localizePath("zh", barePath),
    },
  };
}
