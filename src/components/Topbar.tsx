export default function Topbar() {
  return (
    <div className="bg-[#070b14] text-white/70 py-1.5 text-xs border-b border-white/5 hidden md:block select-none">
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Left: Contact info & coordinates */}
        <div className="flex items-center space-x-5 font-mono text-[11px]">
          <span className="flex items-center space-x-1.5 text-white/60 hover:text-primary transition-colors">
            <i className="fa fa-envelope text-primary text-[10px]" aria-hidden="true"></i>
            <span dangerouslySetInnerHTML={{ __html: '<!--email_off--><a href="mailto:contact@webworks-co.dev" class="hover:underline">contact@webworks-co.dev</a><!--email_on-->' }} />
          </span>

          <span className="text-white/20">|</span>

          <span className="flex items-center space-x-1.5 text-white/60">
            <i className="fa fa-phone text-primary text-[10px]" aria-hidden="true"></i>
            <a href="tel:+212669372603" className="hover:text-primary transition-colors">+212 6 69 37 26 03</a>
          </span>

          <span className="text-white/20">|</span>

          <span className="flex items-center space-x-1 text-white/50 text-[10px]">
            <span className="text-primary font-bold">5+</span>
            <span>ANS EXP.</span>
          </span>
        </div>

        {/* Right: Direct Channels */}
        <div className="flex items-center space-x-4">
          <a
            href="https://wa.me/212669372603?text=Bonjour%20Webworks%2C%20je%20souhaite%20discuter%20d%27un%20projet"
            target="_blank"
            rel="nofollow noopener noreferrer"
            aria-label="Discuter directement sur WhatsApp"
            className="flex items-center space-x-1.5 text-white/70 hover:text-[#25D366] transition-colors py-0.5 px-2 rounded-md hover:bg-white/5"
          >
            <i className="fab fa-whatsapp text-xs text-[#25D366]" aria-hidden="true"></i>
            <span className="text-[11px] font-mono font-medium">WhatsApp</span>
          </a>

          <a
            href="https://github.com/Math-ieu"
            target="_blank"
            rel="nofollow noopener noreferrer"
            aria-label="GitHub de l'équipe Webworks"
            className="flex items-center space-x-1.5 text-white/70 hover:text-white transition-colors py-0.5 px-2 rounded-md hover:bg-white/5"
          >
            <i className="fab fa-github text-xs" aria-hidden="true"></i>
            <span className="text-[11px] font-mono font-medium">GitHub</span>
          </a>

          <a
            href="https://www.linkedin.com/in/mathieu-akakpo-djakpata"
            target="_blank"
            rel="nofollow noopener noreferrer"
            aria-label="LinkedIn de Mathieu AKAKPO-DJAKPATA"
            className="flex items-center space-x-1.5 text-white/70 hover:text-[#0077b5] transition-colors py-0.5 px-2 rounded-md hover:bg-white/5"
          >
            <i className="fab fa-linkedin-in text-xs text-[#0077b5]" aria-hidden="true"></i>
            <span className="text-[11px] font-mono font-medium">LinkedIn</span>
          </a>
        </div>
      </div>
    </div>
  );
}
