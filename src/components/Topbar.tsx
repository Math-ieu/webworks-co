export default function Topbar() {
  return (
    <div className="bg-foreground text-background/80 py-2 text-xs border-b border-background/5 hidden md:block">
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center space-x-6">
          <span className="flex items-center">
            <i className="fa fa-envelope text-primary mr-2"></i>
            <span dangerouslySetInnerHTML={{ __html: '<!--email_off--><a href="mailto:contact@webworks-co.dev" class="hover:text-primary transition-colors">contact@webworks-co.dev</a><!--email_on-->' }} />
          </span>
          <span className="flex items-center">
            <i className="fa fa-phone text-primary mr-2"></i>
            +212 6 69 37 26 03
          </span>
          <span className="flex items-center">
            <i className="fa fa-award text-primary mr-2"></i>
            5 ans d&apos;expérience
          </span>
        </div>
        <div className="flex items-center space-x-5">
          <a
            href="https://wa.me/212669372603?text=Bonjour%20Webworks%2C%20je%20souhaite%20discuter%20d%27un%20projet"
            target="_blank"
            rel="nofollow noopener noreferrer"
            aria-label="Discuter directement sur WhatsApp"
            className="flex items-center space-x-1.5 hover:text-green-400 transition-colors"
          >
            <i className="fab fa-whatsapp text-sm" aria-hidden="true"></i>
            <span className="text-[11px] font-bold">WhatsApp</span>
          </a>
          <a
            href="https://github.com/Math-ieu"
            target="_blank"
            rel="nofollow noopener noreferrer"
            aria-label="GitHub de l'équipe Webworks"
            className="hover:text-primary transition-colors flex items-center space-x-1.5"
          >
            <i className="fab fa-github text-sm" aria-hidden="true"></i>
            <span className="text-[11px] font-bold">GitHub</span>
          </a>
          <a
            href="https://www.linkedin.com/in/mathieu-akakpo-djakpata"
            target="_blank"
            rel="nofollow noopener noreferrer"
            aria-label="LinkedIn de Mathieu AKAKPO-DJAKPATA"
            className="hover:text-primary transition-colors flex items-center space-x-1.5"
          >
            <i className="fab fa-linkedin-in text-sm" aria-hidden="true"></i>
            <span className="text-[11px] font-bold">LinkedIn</span>
          </a>
        </div>
      </div>
    </div>
  );
}
