import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { getDictionary } from "@/dictionaries";
import { isLocale, locales } from "@/lib/i18n";

interface LocaleLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const locale = (await params)?.locale;

  if (!isLocale(locale)) {
    notFound();
  }

  const dictionary = await getDictionary(locale);

  return (
    <>
      <Navbar
        locale={locale}
        labels={{
          brand: "ClawHeart安全市场",
          skills: dictionary.nav.skills,
          packages: dictionary.nav.packages,
          agentSecurity: locale === "zh" ? "安全事件" : "Security Incidents",
          skillsEvaluate: locale === "zh" ? "Skills评测" : "Skills Evaluation",
          searchPlaceholder: dictionary.nav.search_placeholder,
          language: locale === "zh" ? "语言" : "Language",
        }}
      />
      {children}
    </>
  );
}
