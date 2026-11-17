import Link from "next/link";

const usefulLinks = [
  { name: "Accueil", href: "/" },
  { name: "À propos", href: "/a-propos" },
  { name: "Guides Maroc", href: "/guides" },
  { name: "Notre Équipe", href: "/equipe" },
  { name: "Réserver un projet", href: "/reservation" },
  { name: "Contact", href: "/contact" },
  { name: "Mentions Légales & CNDP", href: "/mentions-legales" },
  { name: "Confidentialité Apps", href: "/politique-de-confidentialite" },
];

const serviceLinks = [
  { name: "Développement Web", href: "/developpement-web", code: "WEB" },
  { name: "Applications Mobiles", href: "/developpement-mobile", code: "APP" },
  { name: "IA & Logiciels Métiers", href: "/logiciel-sur-mesure", code: "AI" },
  { name: "Audit & Cybersécurité", href: "/cybersecurite", code: "SEC" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#070b14] text-white pt-20 md:pt-28 pb-12 relative overflow-hidden border-t border-white/10">
      {/* Top Cyber Energy Hairline */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      <div className="absolute inset-0 digital-grid-dark opacity-30 pointer-events-none" />

      {/* Subtle radial glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-14 mb-16 md:mb-20">
          {/* 1. Brand Column */}
          <div className="space-y-5">
            <Link href="/" className="inline-flex items-center space-x-2 group">
              <span className="text-xl md:text-2xl font-black tracking-tight text-white">
                WEBWORKS<span className="text-primary font-mono">&</span>CO
              </span>
            </Link>

            {/* Status indicator */}
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/70 font-mono text-[10px]">
              <span>CASABLANCA • INTERNATIONAL</span>
            </div>

            <p className="text-white/60 leading-relaxed text-xs md:text-sm">
              Agence d&apos;ingénierie web, applications mobiles, automatisation IA et cybersécurité basée à Casablanca. Accompagnement transparent, code source cédé à 100 % et support réactif au Maroc et à l&apos;international.
            </p>

            {/* Direct Connect Buttons */}
            <div className="flex flex-wrap gap-2 pt-2">
              <a
                href="https://wa.me/212669372603?text=Bonjour%20Webworks%2C%20je%20souhaite%20discuter%20d%27un%20projet"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contacter Webworks sur WhatsApp"
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/20 hover:bg-[#25D366] hover:text-white transition-all text-xs font-semibold"
              >
                <i className="fab fa-whatsapp text-xs" aria-hidden="true"></i>
                <span>WhatsApp</span>
              </a>

              <a
                href="https://github.com/Math-ieu"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub des experts Webworks"
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-white/5 text-white/80 border border-white/10 hover:bg-white hover:text-black transition-all text-xs font-semibold"
              >
                <i className="fab fa-github text-xs" aria-hidden="true"></i>
                <span>GitHub</span>
              </a>

              <a
                href="https://www.linkedin.com/in/mathieu-akakpo-djakpata"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Profil LinkedIn de Mathieu AKAKPO-DJAKPATA"
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#0077b5]/10 text-[#0077b5] border border-[#0077b5]/20 hover:bg-[#0077b5] hover:text-white transition-all text-xs font-semibold"
              >
                <i className="fab fa-linkedin-in text-xs" aria-hidden="true"></i>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* 2. Services Links */}
          <div>
            <h4 className="text-[11px] font-mono font-bold uppercase tracking-wider text-primary mb-6 flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block"></span>
              <span>{"//"} EXPERTISES_MÉTIERS</span>
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors text-xs sm:text-sm font-medium flex items-center justify-between group py-0.5"
                  >
                    <span className="group-hover:translate-x-1 transition-transform">{link.name}</span>
                    <span className="font-mono text-[10px] text-white/30 group-hover:text-primary transition-colors">[{link.code}]</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Company Links */}
          <div>
            <h4 className="text-[11px] font-mono font-bold uppercase tracking-wider text-primary mb-6 flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block"></span>
              <span>{"//"} L_AGENCE</span>
            </h4>
            <ul className="space-y-3">
              {usefulLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors text-xs sm:text-sm font-medium flex items-center group py-0.5"
                  >
                    <span className="w-0 group-hover:w-2 h-[1px] bg-primary mr-0 group-hover:mr-2 transition-all"></span>
                    <span className="group-hover:translate-x-0.5 transition-transform">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Contact & Info Column */}
          <div>
            <h4 className="text-[11px] font-mono font-bold uppercase tracking-wider text-primary mb-6 flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block"></span>
              <span>{"//"} COORDONNÉES</span>
            </h4>
            <ul className="space-y-3.5 text-xs sm:text-sm">
              <li className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-primary shrink-0 mt-0.5">
                  <i className="fa fa-map-marker-alt text-xs"></i>
                </div>
                <div className="text-white/70">
                  <p className="font-bold text-white text-xs">Casablanca, Maroc</p>
                  <p className="text-[11px] text-white/50">Maarif • Déploiements globaux</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-primary shrink-0 mt-0.5">
                  <i className="fa fa-phone-alt text-xs"></i>
                </div>
                <div>
                  <a href="tel:+212669372603" className="text-white font-mono font-bold hover:text-primary transition-colors block text-xs">
                    +212 6 69 37 26 03
                  </a>
                  <p className="text-[11px] text-white/50">Support &amp; Permanence continue</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-primary shrink-0 mt-0.5">
                  <i className="fa fa-envelope text-xs"></i>
                </div>
                <div className="text-white/70">
                  <span dangerouslySetInnerHTML={{ __html: '<!--email_off--><a href="mailto:contact@webworks-co.dev" class="text-white/90 font-mono text-xs hover:text-primary transition-colors">contact@webworks-co.dev</a><!--email_on-->' }} />
                  <p className="text-[11px] text-white/50">Réponse sous 24h ouvrées</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Geographic Hubs Strip */}
        <div className="py-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] font-mono text-white/50 text-center md:text-left">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
            <span className="text-primary font-bold">MAROC :</span>
            <span>Casablanca • Rabat • Tanger • Marrakech • Fès • Agadir</span>
          </div>
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-2">
            <span className="hidden md:inline text-white/20">|</span>
            <span className="text-primary font-bold">INTERNATIONAL :</span>
            <span>France • États-Unis • Canada • Europe • Worldwide</span>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] md:text-[11px] font-mono uppercase tracking-wider text-white/40 gap-4 text-center md:text-left">
          <p>&copy; {currentYear} WEBWORKS &amp; CONSULTING • CASABLANCA, MAROC</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/mentions-legales" className="text-white/60 hover:text-primary transition-colors">
              Mentions Légales &amp; Loi 09-08
            </Link>
            <span className="text-white/20">•</span>
            <Link href="/politique-de-confidentialite" className="text-white/60 hover:text-primary transition-colors">
              Confidentialité (Apps &amp; AdMob)
            </Link>
            <span className="text-white/20">•</span>
            <span className="flex items-center space-x-1.5 text-white/60">
              <i className="fa fa-shield-halved text-emerald-400"></i>
              <span>Propriété du code 100% client</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

