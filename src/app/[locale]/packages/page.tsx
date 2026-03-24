import type { Metadata } from "next";
import { PackageCard } from "@/components/packages/PackageCard";
import { getDictionary } from "@/dictionaries";
import { getTagLabel } from "@/lib/constants";
import { getAllPackages } from "@/lib/data";
import { getLocaleAlternates, isLocale, type Locale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = (await params)?.locale;
  const safeLocale: Locale = isLocale(locale) ? locale : "en";
  const dictionary = await getDictionary(safeLocale);
  const alternates = getLocaleAlternates("/packages");

  return {
    title: dictionary.packages_page.title,
    description: dictionary.packages_page.subtitle,
    alternates: {
      canonical: alternates.canonical,
      languages: alternates.languages,
    },
  };
}

export default async function PackagesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = (await params)?.locale;
  const safeLocale: Locale = isLocale(locale) ? locale : "en";
  const dictionary = await getDictionary(safeLocale);
  const packages = getAllPackages(safeLocale);
  const allTags = Array.from(new Set(packages.flatMap((item) => item.tags))).sort();

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-text">{dictionary.packages_page.title}</h1>
        <p className="mt-1 text-sm text-text-secondary">
          {dictionary.packages_page.subtitle}
        </p>
      </div>

      <div className="mb-6 flex flex-wrap gap-1.5">
        {allTags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center rounded-full border border-border px-3 py-1 text-sm text-text-secondary"
          >
            {getTagLabel(safeLocale, tag)}
          </span>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {packages.map((pkg) => (
          <PackageCard key={pkg.id} locale={safeLocale} pkg={pkg} />
        ))}
      </div>
    </div>
  );
}
