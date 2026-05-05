"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Topbar from "./Topbar";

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

  const navLinks = [
    { name: "Accueil", href: "/" },
    { name: "À propos", href: "/about" },
    { name: "Services", href: "/service", hasMega: true },
    { name: "Équipe", href: "/team" },
    { name: "Contact", href: "/contact" },
  ];

  const services = [
    { title: "Développement Web", desc: "Sites vitrines, SaaS et E-commerce.", href: "/web", icon: "code" },
    { title: "Applications Mobiles", desc: "iOS & Android (Natif/Hybride).", href: "/mobile", icon: "mobile-alt" },
    { title: "Logiciels Desktop", desc: "Windows, macOS & Linux.", href: "/desktop", icon: "desktop" },
    { title: "Installation de logiciel", desc: "Solutions logicielles professionnelles.", href: "/logiciel", icon: "cog" },
  ];

  const isHomeHero = pathname === "/" && !isScrolled;

  return (
    <header className="fixed top-0 w-full z-50 transition-all duration-300">
      <Topbar />
      <nav
        className={`transition-all duration-300 ${
          isScrolled 
            ? "py-3 glass shadow-lg border-b border-gray-100" 
            : (isHomeHero ? "py-5 bg-transparent" : "py-5 bg-white shadow-sm border-b border-gray-100")
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-2 group">
            <span className={`text-2xl font-black tracking-tighter transition-colors duration-300 ${
              isHomeHero ? "text-white" : "text-black"
            }`}>
              WEBWORKS<span className="text-primary">&</span>CO
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <div 
                key={link.name}
                className="relative group py-2"
                onMouseEnter={() => link.hasMega && setIsMegaMenuOpen(true)}
                onMouseLeave={() => link.hasMega && setIsMegaMenuOpen(false)}
              >
                <Link
                  href={link.href}
                  className={`text-[13px] font-bold uppercase tracking-widest transition-all hover:text-primary flex items-center ${
                    pathname === link.href || (link.hasMega && pathname.startsWith('/service'))
                      ? "text-primary" 
                      : (isHomeHero ? "text-white/90" : "text-black/70")
                  }`}
                >
                  {link.name}
                  {link.hasMega && <i className="fa fa-chevron-down ml-2 text-[10px] opacity-50 group-hover:rotate-180 transition-transform"></i>}
                </Link>

                {/* Mega Menu Dropdown */}
                {link.hasMega && isMegaMenuOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 w-[600px] bg-white shadow-2xl rounded-3xl p-8 grid grid-cols-2 gap-6 animate-in fade-in zoom-in-95 duration-200 border border-gray-100">
                    {services.map((s) => (
                      <Link 
                        key={s.href} 
                        href={s.href}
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
                      <Link href="/service" className="text-[11px] font-black uppercase tracking-[0.2em] text-primary hover:underline">
                        Tous les services <i className="fa fa-arrow-right ml-2"></i>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            ))}
            <Link
              href="/booking"
              className="bg-primary text-white px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all shadow-xl shadow-primary/20"
            >
              Réserver
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className={`md:hidden p-2 rounded-lg ${isHomeHero ? "text-white" : "text-black"}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-2xl py-8 px-6 border-t border-gray-100 flex flex-col space-y-6 animate-in slide-in-from-top duration-300 max-h-[80vh] overflow-y-auto">
            {navLinks.map((link) => (
              <div key={link.name}>
                <Link
                  href={link.href}
                  className={`text-sm font-black uppercase tracking-widest ${
                    pathname === link.href ? "text-primary" : "text-black/70"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
                {link.hasMega && (
                  <div className="mt-4 ml-4 flex flex-col space-y-3 border-l-2 border-gray-50 pl-4">
                    {services.map((s) => (
                      <Link 
                        key={s.href} 
                        href={s.href}
                        className="text-[12px] font-bold text-black/50 hover:text-primary uppercase tracking-wider"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {s.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link
              href="/booking"
              className="bg-primary text-white px-6 py-4 rounded-2xl text-center font-black uppercase tracking-widest shadow-lg shadow-primary/20"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Réserver
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
