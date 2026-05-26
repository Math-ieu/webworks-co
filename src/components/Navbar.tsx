"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Topbar from "./Topbar";
import LanguageSwitcher from "./LanguageSwitcher";
import type { Locale } from "@/i18n/config";

const copy = {
  fr: {
    navLinks: [
      { name: "Accueil", href: "/", hasMega: false },
      { name: "À propos", href: "/about", hasMega: false },
      { name: "Services", href: "/service", hasMega: true },
      { name: "Équipe", href: "/team", hasMega: false },
      { name: "Contact", href: "/contact", hasMega: false },
    ],
    services: [
      { title: "Développement Web", desc: "Sites vitrines, SaaS et E-commerce.", href: "/web", icon: "code" },
      { title: "Applications Mobiles", desc: "iOS & Android (Natif/Hybride).", href: "/mobile", icon: "mobile-alt" },
      { title: "IA & Logiciels Métiers", desc: "Intégration d'IA et logiciels complexes.", href: "/desktop", icon: "robot" },
      { title: "Audit & Cybersécurité", desc: "Audits OWASP et tests d'intrusion.", href: "/cybersecurity", icon: "shield-halved" },
    ],
    allServices: "Tous les services",
    book: "Réserver",
    bookProject: "Réserver un projet",
    toggleLabel: "Ouvrir le menu",
  },
  en: {
    navLinks: [
      { name: "Home", href: "/", hasMega: false },
      { name: "About", href: "/about", hasMega: false },
      { name: "Services", href: "/service", hasMega: true },
      { name: "Team", href: "/team", hasMega: false },
      { name: "Contact", href: "/contact", hasMega: false },
    ],
    services: [
      { title: "Web Development", desc: "Showcase sites, SaaS and E-commerce.", href: "/web", icon: "code" },
      { title: "Mobile Apps", desc: "iOS & Android (Native/Hybrid).", href: "/mobile", icon: "mobile-alt" },
      { title: "AI & Custom Software", desc: "AI integration and custom software.", href: "/desktop", icon: "robot" },
      { title: "Audit & Cybersecurity", desc: "OWASP audits and penetration testing.", href: "/cybersecurity", icon: "shield-halved" },
    ],
    allServices: "All services",
    book: "Book",
    bookProject: "Book a project",
    toggleLabel: "Toggle menu",
  },
} as const;

interface NavbarProps {
  locale: Locale;
}

export default function Navbar({ locale }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const pathname = usePathname();

  const t = copy[locale];
  const navLinks = t.navLinks;
  const services = t.services;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHomeHero = (pathname === "/" || pathname === `/${locale}` || pathname === `/fr` || pathname === `/en`) && !isScrolled;

  return (
    <header className="fixed top-0 w-full z-50 transition-all duration-300">
      <Topbar locale={locale} />
      <nav
        className={`transition-all duration-300 ${
          isScrolled
            ? "py-3 glass shadow-lg border-b border-gray-100"
            : isHomeHero
              ? "py-5 bg-transparent"
              : "py-5 bg-white shadow-sm border-b border-gray-100"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
          <Link href={`/${locale}`} className="flex items-center space-x-2 group">
            <span
              className={`text-xl md:text-2xl font-black tracking-tighter transition-colors duration-300 ${
                isHomeHero ? "text-white" : "text-black"
              }`}
            >
              WEBWORKS<span className="text-primary">&</span>CO
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-10">
            {navLinks.map((link) => {
              const linkPath = `/${locale}${link.href === "/" ? "" : link.href}`;
              const isLinkActive = pathname === linkPath || (link.hasMega && pathname.startsWith(`/${locale}/service`));

              return (
                <div
                  key={link.name}
                  className="relative group py-2"
                  onMouseEnter={() => link.hasMega && setIsMegaMenuOpen(true)}
                  onMouseLeave={() => link.hasMega && setIsMegaMenuOpen(false)}
                >
                  <Link
                    href={linkPath}
                    className={`text-[13px] font-bold uppercase tracking-widest transition-all hover:text-primary flex items-center ${
                      isLinkActive
                        ? "text-primary"
                        : isHomeHero
                          ? "text-white/90"
                          : "text-black/70"
                    }`}
                  >
                    {link.name}
                    {link.hasMega && (
                      <i className="fa fa-chevron-down ml-2 text-[10px] opacity-50 group-hover:rotate-180 transition-transform"></i>
                    )}
                  </Link>

                  {/* Mega Menu Dropdown */}
                  {link.hasMega && isMegaMenuOpen && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 w-[600px] bg-white shadow-2xl rounded-3xl p-8 grid grid-cols-2 gap-6 animate-in fade-in zoom-in-95 duration-200 border border-gray-100">
                      {services.map((s) => (
                        <Link
                          key={s.href}
                          href={`/${locale}${s.href}`}
                          className="flex items-start space-x-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors group/item"
                        >
                          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover/item:bg-primary group-hover/item:text-white transition-colors">
                            <i className={`fa fa-${s.icon}`}></i>
                          </div>
                          <div>
                            <div className="text-sm font-black uppercase tracking-tight text-black">{s.title}</div>
                            <div className="text-xs text-black/50 font-medium leading-relaxed">{s.desc}</div>
                          </div>
                        </Link>
                      ))}
                      <div className="col-span-2 pt-4 border-t border-gray-50">
                        <Link href={`/${locale}/service`} className="text-[11px] font-black uppercase tracking-[0.2em] text-primary hover:underline">
                          {t.allServices} <i className="fa fa-arrow-right ml-2"></i>
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
            <Link
              href={`/${locale}/booking`}
              className="bg-primary text-white px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all shadow-xl shadow-primary/20"
            >
              {t.book}
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="lg:hidden flex items-center space-x-3">
            <LanguageSwitcher locale={locale} size="sm" tone={isHomeHero ? "dark" : "light"} />
            <button
              className={`p-2 rounded-xl transition-colors ${
                isHomeHero ? "text-white hover:bg-white/10" : "text-black hover:bg-gray-100"
              }`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={t.toggleLabel}
            >
              <div className="w-6 h-5 relative flex flex-col justify-between">
                <span
                  className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 ${
                    isMobileMenuOpen ? "rotate-45 translate-y-2.5" : ""
                  }`}
                />
                <span
                  className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 ${
                    isMobileMenuOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 ${
                    isMobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden absolute top-full left-0 w-full bg-white shadow-2xl transition-all duration-500 origin-top ${
            isMobileMenuOpen ? "opacity-100 scale-y-100 visible" : "opacity-0 scale-y-95 invisible"
          }`}
        >
          <div className="container mx-auto px-6 py-10 flex flex-col space-y-8 max-h-[85vh] overflow-y-auto">
            {navLinks.map((link) => {
              const linkPath = `/${locale}${link.href === "/" ? "" : link.href}`;
              const isLinkActive = pathname === linkPath;

              return (
                <div key={link.name} className="border-b border-gray-50 pb-6 last:border-0 last:pb-0">
                  <Link
                    href={linkPath}
                    className={`text-lg font-black uppercase tracking-widest flex justify-between items-center ${
                      isLinkActive ? "text-primary" : "text-black"
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                    {isLinkActive && <div className="w-2 h-2 bg-primary rounded-full" />}
                  </Link>
                  {link.hasMega && (
                    <div className="mt-6 grid grid-cols-1 gap-4">
                      {services.map((s) => (
                        <Link
                          key={s.href}
                          href={`/${locale}${s.href}`}
                          className="flex items-center space-x-4 p-4 bg-gray-50 rounded-2xl active:bg-gray-100 transition-colors"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-primary shadow-sm">
                            <i className={`fa fa-${s.icon}`}></i>
                          </div>
                          <span className="text-xs font-black uppercase tracking-tight text-black/70">{s.title}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            <Link
              href={`/${locale}/booking`}
              className="bg-primary text-white px-6 py-5 rounded-2xl text-center font-black uppercase tracking-widest shadow-xl shadow-primary/20 active:scale-95 transition-transform"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {t.bookProject}
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
