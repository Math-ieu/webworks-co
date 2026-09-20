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
            5 ans d'expérience
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <a
            href="https://www.linkedin.com/company/webworks-consulting"
            target="_blank"
            rel="nofollow noopener noreferrer"
            aria-label="LinkedIn de Webworks & Consulting"
            className="hover:text-primary transition-colors"
          >
            <i className="fab fa-linkedin-in" aria-hidden="true"></i>
          </a>
          <a
            href="https://www.instagram.com/webworks.co"
            target="_blank"
            rel="nofollow noopener noreferrer"
            aria-label="Instagram de Webworks & Consulting"
            className="hover:text-primary transition-colors"
          >
            <i className="fab fa-instagram" aria-hidden="true"></i>
          </a>
          <a
            href="https://www.facebook.com/webworks.co"
            target="_blank"
            rel="nofollow noopener noreferrer"
            aria-label="Facebook de Webworks & Consulting"
            className="hover:text-primary transition-colors"
          >
            <i className="fab fa-facebook-f" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </div>
  );
}
