import Link from "next/link";
import { getDictionary } from "@/dictionaries";
import { localizePath, type Locale } from "@/lib/i18n";

export default async function NotFound({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const locale = (await params)?.locale ?? "en";
  const dictionary = await getDictionary(locale);

  return (
    <div className="flex flex-col items-center justify-center px-4 py-24">
      <h1 className="text-4xl font-bold text-text">{dictionary.not_found.title}</h1>
      <p className="mt-2 text-text-secondary">{dictionary.not_found.message}</p>
      <Link
        href={localizePath(locale, "/skills")}
        className="mt-6 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
      >
        {dictionary.not_found.back}
      </Link>
    </div>
  );
}
