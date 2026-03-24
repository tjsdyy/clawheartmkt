import { redirect } from "next/navigation";
import { isLocale, localizePath } from "@/lib/i18n";

interface LocalizedHomePageProps {
  params: Promise<{ locale: string }>;
}

export default async function LocalizedHomePage({
  params,
}: LocalizedHomePageProps) {
  const locale = (await params)?.locale;

  if (!isLocale(locale)) {
    redirect("/skills");
  }

  redirect(localizePath(locale, "/skills"));
}
