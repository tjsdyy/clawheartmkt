"use client";

import Link from "next/link";
import { Suspense, useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import {
  localeOptions,
  localizePath,
  stripLocalePrefix,
  type Locale,
} from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { SearchBar } from "./SearchBar";

interface NavbarProps {
  locale: Locale;
  labels: {
    brand: string;
    skills: string;
    packages: string;
    agentSecurity: string;
    skillsEvaluate: string;
    searchPlaceholder: string;
    language: string;
  };
}

export function Navbar({ locale, labels }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50">
      <div className="mx-auto max-w-6xl px-4 pt-3">
        <div className="glass-panel relative overflow-visible rounded-[1.4rem]">
          <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
          <div className="flex min-h-[68px] flex-wrap items-center gap-3 px-4 py-3 lg:flex-nowrap lg:px-5">
            <Link
              href={localizePath(locale, "/skills")}
              className="flex min-w-0 items-center gap-3"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/10 bg-[linear-gradient(180deg,#ffffff,#eef6ff)] text-primary shadow-[0_12px_28px_rgba(28,125,242,0.12)]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </span>
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-[0.24em] text-text-tertiary">
                  Agent Security Market
                </p>
                <span className="block truncate text-sm font-semibold text-text sm:text-base">
                  {labels.brand}
                </span>
              </div>
            </Link>

            <NavLinks locale={locale} labels={labels} />

            <div className="w-full lg:ml-auto lg:max-w-[300px]">
              <SearchBar locale={locale} placeholder={labels.searchPlaceholder} />
            </div>

            <Suspense fallback={null}>
              <LocaleSwitcher
                locale={locale}
                label={labels.language}
              />
            </Suspense>
          </div>
        </div>
      </div>
    </header>
  );
}

function NavLinks({
  locale,
  labels,
}: Pick<NavbarProps, "locale" | "labels">) {
  const pathname = usePathname();
  const navItems = [
    { href: localizePath(locale, "/skills"), label: labels.skills },
    { href: localizePath(locale, "/packages"), label: labels.packages },
    { href: localizePath(locale, "/agent-security"), label: labels.agentSecurity },
    { href: localizePath(locale, "/skills-evaluate"), label: labels.skillsEvaluate },
  ];

  return (
    <nav className="flex flex-wrap items-center gap-2 lg:flex-nowrap">
      {navItems.map((item) => {
        const isActive =
          pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "rounded-full border px-3 py-1.5 text-sm font-medium transition-all",
              isActive
                ? "border-primary/20 bg-primary-light text-primary shadow-[0_12px_28px_rgba(28,125,242,0.08)]"
                : "border-transparent bg-white/55 text-text-secondary hover:border-border-hover hover:bg-white/80 hover:text-text"
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function LocaleSwitcher({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const barePath = stripLocalePrefix(pathname);
  const query = searchParams.toString();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function getTargetPath(targetLocale: Locale) {
    const path = localizePath(targetLocale, barePath);
    return query ? `${path}?${query}` : path;
  }

  const currentOption =
    localeOptions.find((option) => option.value === locale) ?? localeOptions[0];

  return (
    <div
      ref={ref}
      className="relative flex shrink-0 items-center gap-2 text-xs text-text-secondary"
    >
      <span className="hidden sm:inline">{label}</span>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "inline-flex items-center gap-2 rounded-full border border-border bg-white/80 px-3 py-1.5 text-xs font-medium text-text outline-none transition-colors",
          "hover:border-border-hover focus:border-primary"
        )}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={label}
      >
        <span>{currentOption.label}</span>
        <svg className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")} viewBox="0 0 20 20" fill="none" stroke="currentColor">
          <path d="M5 7.5L10 12.5L15 7.5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div className="glass-panel absolute right-0 top-full z-50 mt-2 min-w-[132px] rounded-2xl p-1.5">
          {localeOptions.map((option) => {
            const href = getTargetPath(option.value);
            const isActive = option.value === locale;

            return (
              <Link
                key={option.value}
                href={href}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center justify-between rounded-xl px-3 py-2 text-sm transition-colors",
                  isActive
                    ? "bg-primary-light font-medium text-primary"
                    : "text-text-secondary hover:bg-white/75 hover:text-text"
                )}
              >
                <span>{option.label}</span>
                {isActive && (
                  <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor">
                    <path d="M5 10.5L8.5 14L15 7.5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
