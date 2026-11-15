"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Topbar from "./Topbar";

const navLinks = [
  { name: "Accueil", href: "/", hasMega: false },
  { name: "À propos", href: "/a-propos", hasMega: false },
  { name: "Services", href: "/services", hasMega: true },
  { name: "Guides", href: "/guides", hasMega: false },
  { name: "Équipe", href: "/equipe", hasMega: false },
  { name: "Contact", href: "/contact", hasMega: false },
];

const services = [
  {
    tag: "01.WEB",
    title: "Développement Web",
    desc: "Sites vitrines rapides, boutiques e-commerce CMI et plateformes SaaS sur mesure.",
    href: "/developpement-web",
    icon: "code",
  },
  {
    tag: "02.MOBILE",
    title: "Applications Mobiles",
    desc: "Applications iOS & Android fluides publiées sur App Store et Google Play.",
    href: "/developpement-mobile",
    icon: "mobile-screen-button",
  },
  {
    tag: "03.IA & MÉTIER",
    title: "IA & Logiciels Métiers",
    desc: "Automatisation intelligente, assistants IA privés et outils de gestion sur mesure.",
    href: "/logiciel-sur-mesure",
    icon: "brain",
  },
  {
    tag: "04.SÉCURITÉ",
    title: "Audit & Cybersécurité",
    desc: "Tests d'intrusion, revue de code OWASP et mise en conformité Loi 09-08 / DGSSI.",
    href: "/cybersecurite",
    icon: "shield-halved",
  },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHomeHero = pathname === "/" && !isScrolled;

  return (
    <header className="fixed top-0 w-full z-50 transition-all duration-300">
      <Topbar />
      <nav
        className={`transition-all duration-300 ${
          isScrolled
            ? "py-3 bg-white/95 backdrop-blur-xl shadow-lg shadow-black/5 border-b border-slate-200/80"
            : isHomeHero
              ? "py-4 bg-[#070b14]/70 backdrop-blur-md border-b border-white/10"
              : "py-4 bg-white/95 backdrop-blur-xl shadow-sm border-b border-slate-200/80"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-2 group">
            <span
              className={`text-lg md:text-xl font-black tracking-tight transition-colors duration-300 ${
                isHomeHero ? "text-white" : "text-slate-900"
              }`}
            >
              WEBWORKS<span className="text-primary font-mono">&</span>CO
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isLinkActive = pathname === link.href || (link.hasMega && pathname.startsWith("/services"));

              return (
                <div
                  key={link.name}
                  className="relative group py-2"
                  onMouseEnter={() => link.hasMega && setIsMegaMenuOpen(true)}
                  onMouseLeave={() => link.hasMega && setIsMegaMenuOpen(false)}
                >
                  <Link
                    href={link.href}
                    className={`text-[12px] font-bold uppercase tracking-widest transition-all hover:text-primary flex items-center ${
                      isLinkActive
                        ? "text-primary"
                        : isHomeHero
                          ? "text-slate-200 hover:text-white"
                          : "text-slate-700 hover:text-slate-950"
                    }`}
                  >
                    {link.name}
                    {link.hasMega && (
                      <i className="fa fa-chevron-down ml-1.5 text-[9px] opacity-60 group-hover:rotate-180 transition-transform"></i>
                    )}
                  </Link>

                  {/* Mega Menu Dropdown */}
                  {link.hasMega && isMegaMenuOpen && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 w-[640px] bg-white/98 backdrop-blur-2xl shadow-2xl rounded-2xl p-6 grid grid-cols-2 gap-4 animate-in fade-in zoom-in-95 duration-200 border border-slate-200/90">
                      {services.map((s) => (
                        <Link
                          key={s.href}
                          href={s.href}
                          className="flex items-start space-x-3.5 p-3.5 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200/60 transition-all group/item"
                        >
                          <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover/item:bg-primary group-hover/item:text-white transition-colors shrink-0 mt-0.5">
                            <i className={`fa fa-${s.icon} text-sm`}></i>
                          </div>
                          <div>
                            <div className="flex items-center space-x-2">
                              <span className="text-[10px] font-mono text-primary font-bold">{s.tag}</span>
                              <div className="text-xs font-black uppercase tracking-tight text-slate-900 group-hover/item:text-primary transition-colors">
                                {s.title}
                              </div>
                            </div>
                            <div className="text-[11px] text-slate-500 font-normal leading-relaxed mt-1">{s.desc}</div>
                          </div>
                        </Link>
                      ))}
                      <div className="col-span-2 pt-3 border-t border-slate-100 flex items-center justify-between">
                        <span className="font-mono text-[10px] text-slate-400">
                          CASABLANCA • MAROC &amp; INTERNATIONAL
                        </span>
                        <Link
                          href="/services"
                          className="text-[11px] font-black uppercase tracking-widest text-primary hover:text-primary-dark transition-colors inline-flex items-center"
                        >
                          Explorer les 4 services <i className="fa fa-arrow-right ml-2 text-[10px]"></i>
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            <Link
              href="/reservation"
              className="relative inline-flex items-center justify-center px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest text-white bg-primary hover:bg-primary-dark transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40 active:scale-95"
            >
              <span>Réserver</span>
              <i className="fa fa-arrow-right ml-2 text-[10px]" aria-hidden="true"></i>
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="lg:hidden flex items-center space-x-3">
            <button
              className={`p-2 rounded-xl transition-colors ${
                isHomeHero ? "text-white hover:bg-white/10" : "text-slate-900 hover:bg-slate-100"
              }`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Ouvrir le menu"
            >
              <div className="w-6 h-5 relative flex flex-col justify-between">
                <span
                  className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 ${
                    isMobileMenuOpen ? "rotate-45 translate-y-2" : ""
                  }`}
                />
                <span
                  className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 ${
                    isMobileMenuOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 ${
                    isMobileMenuOpen ? "-rotate-45 -translate-y-2.5" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden absolute top-full left-0 w-full bg-white shadow-2xl transition-all duration-300 origin-top border-b border-slate-200 ${
            isMobileMenuOpen ? "opacity-100 scale-y-100 visible" : "opacity-0 scale-y-95 invisible"
          }`}
        >
          <div className="container mx-auto px-6 py-8 flex flex-col space-y-6 max-h-[85vh] overflow-y-auto">
            {navLinks.map((link) => {
              const isLinkActive = pathname === link.href;

              return (
                <div key={link.name} className="border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                  <Link
                    href={link.href}
                    className={`text-base font-black uppercase tracking-wider flex justify-between items-center ${
                      isLinkActive ? "text-primary" : "text-slate-900"
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <span>{link.name}</span>
                    {isLinkActive && <span className="w-2 h-2 bg-primary rounded-full" />}
                  </Link>
                  {link.hasMega && (
                    <div className="mt-4 grid grid-cols-1 gap-2.5">
                      {services.map((s) => (
                        <Link
                          key={s.href}
                          href={s.href}
                          className="flex items-center space-x-3 p-3 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-primary shadow-xs border border-slate-200/60 shrink-0">
                            <i className={`fa fa-${s.icon} text-xs`}></i>
                          </div>
                          <div>
                            <span className="text-xs font-black uppercase tracking-tight text-slate-800 block">
                              {s.title}
                            </span>
                            <span className="text-[10px] text-slate-500 font-mono">{s.tag}</span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            <Link
              href="/reservation"
              className="bg-primary hover:bg-primary-dark text-white px-6 py-4 rounded-xl text-center font-black uppercase tracking-widest shadow-xl shadow-primary/25 active:scale-95 transition-all text-xs flex items-center justify-center space-x-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span>Réserver un projet</span>
              <i className="fa fa-arrow-right text-xs" aria-hidden="true"></i>
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}

