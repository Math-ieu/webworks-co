"use client";

import { useRouter, usePathname } from "next/navigation";
import { localeCookieName, locales } from "@/i18n/config";
import type { Locale } from "@/i18n/config";

const labelMap: Record<Locale, string> = {
  fr: "FR",
  en: "EN",
};

interface LanguageSwitcherProps {
  locale: Locale;
  size?: "sm" | "md";
  tone?: "dark" | "light";
}

function updateLocaleCookie(nextLocale: Locale) {
  if (typeof window !== "undefined") {
    const doc = window.document;
    doc.cookie = `${localeCookieName}=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
  }
}

export default function LanguageSwitcher({ locale, size = "md", tone = "dark" }: LanguageSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname();

  function setLocale(nextLocale: Locale) {
    if (nextLocale === locale) return;
    updateLocaleCookie(nextLocale);

    let newPathname = pathname;
    const startsWithLocale = locales.some(
      (l) => pathname.startsWith(`/${l}/`) || pathname === `/${l}`
    );

    if (startsWithLocale) {
      const segments = pathname.split("/");
      segments[1] = nextLocale;
      newPathname = segments.join("/");
    } else {
      newPathname = `/${nextLocale}${pathname === "/" ? "" : pathname}`;
    }

    window.location.href = newPathname;
  }

  const baseClasses =
    size === "sm"
      ? "text-[10px] px-3 py-1.5"
      : "text-xs px-4 py-2";

  const containerClasses =
    tone === "dark"
      ? "bg-white/10 border-white/20"
      : "bg-black/5 border-black/10";
  const activeClasses = tone === "dark" ? "bg-white text-black" : "bg-black text-white";
  const inactiveClasses = tone === "dark" ? "text-white/80 hover:text-white" : "text-black/70 hover:text-black";

  return (
    <div className={`inline-flex items-center rounded-full border ${containerClasses}`}>
      {locales.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLocale(code)}
          className={`${baseClasses} font-black uppercase tracking-widest rounded-full transition-all ${
            locale === code ? activeClasses : inactiveClasses
          }`}
          aria-pressed={locale === code}
        >
          {labelMap[code]}
        </button>
      ))}
    </div>
  );
}
