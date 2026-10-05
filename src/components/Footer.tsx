import Link from "next/link";

const usefulLinks = [
  { name: "Accueil", href: "/" },
  { name: "À propos", href: "/a-propos" },
  { name: "Notre Équipe", href: "/equipe" },
  { name: "Réserver un projet", href: "/reservation" },
  { name: "Contact", href: "/contact" },
];

const serviceLinks = [
  { name: "Développement Web", href: "/developpement-web" },
  { name: "Applications Mobiles", href: "/developpement-mobile" },
  { name: "IA & Logiciels Métiers", href: "/logiciel-sur-mesure" },
  { name: "Audit & Cybersécurité", href: "/cybersecurite" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0b0f19] text-white pt-20 md:pt-32 pb-12 relative overflow-hidden border-t border-white/5">
      {/* Background radial gradient glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16 mb-16 md:mb-24">
          {/* 1. Brand Column */}
          <div className="space-y-6">
            <Link href="/" className="inline-block group">
              <span className="text-2xl md:text-3xl font-black tracking-tighter text-white">
                WEBWORKS<span className="text-primary">&</span>CO
              </span>
            </Link>
            <p className="text-white/60 leading-relaxed text-sm md:text-base">
              Agence d&apos;ingénierie logicielle, d&apos;intelligence artificielle et de cyberdéfense d&apos;élite. Nous concevons des écosystèmes digitaux sur mesure, robustes et sécurisés par design.
            </p>

            {/* Direct Connect Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="https://wa.me/212669372603?text=Bonjour%20Webworks%2C%20je%20souhaite%20discuter%20d%27un%20projet"
                target="_blank"
                rel="nofollow noopener noreferrer"
                aria-label="Contacter Webworks sur WhatsApp"
                className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/20 hover:bg-[#25D366] hover:text-white transition-all text-xs font-bold"
              >
                <i className="fab fa-whatsapp text-sm" aria-hidden="true"></i>
                <span>WhatsApp Direct</span>
              </a>

              <a
                href="https://github.com/Math-ieu"
                target="_blank"
                rel="nofollow noopener noreferrer"
                aria-label="GitHub des experts Webworks"
                className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-white/5 text-white/80 border border-white/10 hover:bg-white hover:text-black transition-all text-xs font-bold"
              >
                <i className="fab fa-github text-sm" aria-hidden="true"></i>
                <span>GitHub</span>
              </a>

              <a
                href="https://www.linkedin.com/in/mathieu-akakpo-djakpata"
                target="_blank"
                rel="nofollow noopener noreferrer"
                aria-label="Profil LinkedIn de Mathieu AKAKPO-DJAKPATA"
                className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-[#0077b5]/10 text-[#0077b5] border border-[#0077b5]/20 hover:bg-[#0077b5] hover:text-white transition-all text-xs font-bold"
              >
                <i className="fab fa-linkedin-in text-sm" aria-hidden="true"></i>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* 2. Services Links */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.25em] text-primary mb-6 md:mb-8 flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-primary inline-block"></span>
              <span>Nos Services</span>
            </h4>
            <ul className="space-y-3.5">
              {serviceLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors text-sm font-semibold flex items-center group"
                  >
                    <span className="w-0 group-hover:w-3 h-[2px] bg-primary mr-0 group-hover:mr-2.5 transition-all duration-300"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Company Links */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.25em] text-primary mb-6 md:mb-8 flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-primary inline-block"></span>
              <span>L&apos;Agence</span>
            </h4>
            <ul className="space-y-3.5">
              {usefulLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors text-sm font-semibold flex items-center group"
                  >
                    <span className="w-0 group-hover:w-3 h-[2px] bg-primary mr-0 group-hover:mr-2.5 transition-all duration-300"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Contact & Info Column */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.25em] text-primary mb-6 md:mb-8 flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-primary inline-block"></span>
              <span>Contact & Siège</span>
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3.5">
                <div className="w-9 h-9 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-primary flex-shrink-0 mt-0.5">
                  <i className="fa fa-map-marker-alt text-xs"></i>
                </div>
                <div className="text-white/70 leading-snug">
                  <p className="font-bold text-white">Casablanca, Maroc</p>
                  <p className="text-xs text-white/50">Maarif • Présence internationale</p>
                </div>
              </li>
              <li className="flex items-start space-x-3.5">
                <div className="w-9 h-9 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-primary flex-shrink-0 mt-0.5">
                  <i className="fa fa-phone-alt text-xs"></i>
                </div>
                <div>
                  <a href="tel:+212669372603" className="text-white font-bold hover:text-primary transition-colors block">
                    +212 6 69 37 26 03
                  </a>
                  <p className="text-xs text-white/50">Lun - Sam : 08h30 - 19h00</p>
                </div>
              </li>
              <li className="flex items-start space-x-3.5">
                <div className="w-9 h-9 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-primary flex-shrink-0 mt-0.5">
                  <i className="fa fa-envelope text-xs"></i>
                </div>
                <div className="text-white/70">
                  <span dangerouslySetInnerHTML={{ __html: '<!--email_off--><a href="mailto:contact@webworks-co.dev" class="text-white/90 font-medium hover:text-primary transition-colors">contact@webworks-co.dev</a><!--email_on-->' }} />
                  <p className="text-xs text-white/50">Réponse sous 24h ouvrées</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] md:text-xs font-bold uppercase tracking-widest text-white/40 gap-4 text-center md:text-left">
          <p>&copy; {currentYear} WEBWORKS &amp; CONSULTING. TOUS DROITS RÉSERVÉS.</p>
          <div className="flex items-center space-x-6 text-[10px] font-bold">
            <span className="flex items-center space-x-1.5 text-white/60">
              <i className="fa fa-shield-alt text-primary"></i>
              <span>Sécurité &amp; Confidentialité Garanties</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
