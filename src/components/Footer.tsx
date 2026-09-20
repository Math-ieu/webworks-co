import Link from "next/link";

const usefulLinks = [
  { name: "Accueil", href: "/" },
  { name: "À propos", href: "/a-propos" },
  { name: "Équipe", href: "/equipe" },
  { name: "Contact", href: "/contact" },
  { name: "Réserver", href: "/reservation" },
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
    <footer className="bg-foreground text-background pt-20 md:pt-32 pb-12 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -mr-48 -mt-48 blur-[100px]" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16 mb-16 md:mb-24">
          {/* Brand Column */}
          <div className="space-y-6 md:space-y-8">
            <h3 className="text-2xl md:text-3xl font-black tracking-tighter">WEBWORKS<span className="text-primary">&</span>CO</h3>
            <p className="text-background/60 leading-relaxed text-base md:text-lg">
              Expertise de 5 ans dans la transformation digitale. Nous concevons des solutions sur mesure qui propulsent votre croissance.
            </p>
            <div className="flex space-x-4 md:space-x-5">
              {[
                { name: "linkedin", href: "https://www.linkedin.com/company/webworks-consulting", label: "Page LinkedIn de Webworks & Consulting" },
                { name: "instagram", href: "https://www.instagram.com/webworks.co", label: "Page Instagram de Webworks & Consulting" },
                { name: "facebook", href: "https://www.facebook.com/webworks.co", label: "Page Facebook de Webworks & Consulting" },
                { name: "youtube", href: "https://www.youtube.com/@webworks-co", label: "Chaîne YouTube de Webworks & Consulting" },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl border border-background/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all group bg-background/5"
                >
                  <i className={`fab fa-${social.name} text-background group-hover:scale-110 transition-transform text-sm md:text-base`} aria-hidden="true"></i>
                </a>
              ))}
            </div>
          </div>

          {/* Useful Links */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-primary mb-10">Liens Utiles</h4>
            <ul className="space-y-4">
              {usefulLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-background/80 hover:text-primary transition-colors font-bold text-sm uppercase tracking-widest flex items-center group">
                    <span className="w-0 group-hover:w-4 h-[2px] bg-primary mr-0 group-hover:mr-3 transition-all duration-300"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-primary mb-10">Nos Services</h4>
            <ul className="space-y-4">
              {serviceLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-background/80 hover:text-primary transition-colors font-bold text-sm uppercase tracking-widest flex items-center group">
                    <span className="w-0 group-hover:w-4 h-[2px] bg-primary mr-0 group-hover:mr-3 transition-all duration-300"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-primary mb-10">Contact</h4>
            <ul className="space-y-6">
              <li className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-background/5 rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                  <i className="fa fa-map-marker-alt"></i>
                </div>
                <span className="text-background/70 font-medium">Maarif, Casablanca, Maroc</span>
              </li>
              <li className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-background/5 rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                  <i className="fa fa-phone-alt"></i>
                </div>
                <span className="text-background/70 font-medium">+212 6 69 37 26 03</span>
              </li>
              <li className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-background/5 rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                  <i className="fa fa-envelope"></i>
                </div>
                <span dangerouslySetInnerHTML={{ __html: '<!--email_off--><a href="mailto:contact@webworks-co.dev" class="text-background/70 font-medium hover:text-primary transition-colors">contact@webworks-co.dev</a><!--email_on-->' }} />
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/10 pt-12 flex flex-col md:flex-row justify-between items-center text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] text-background/40 text-center md:text-left">
          <p>&copy; {currentYear} WEBWORKS & CONSULTING. TOUS DROITS RÉSERVÉS.</p>
        </div>
      </div>
    </footer>
  );
}
