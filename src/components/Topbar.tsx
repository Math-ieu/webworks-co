import Link from "next/link";

export default function Topbar() {
  return (
    <div className="bg-foreground text-background/80 py-2 text-xs border-b border-background/5 hidden md:block">
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center space-x-6">
          <span className="flex items-center">
            <i className="fa fa-envelope text-primary mr-2"></i>
            contact@webworks-co.dev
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
        <div className="flex items-center space-x-4">
          <a href="#" className="hover:text-primary transition-colors"><i className="fab fa-facebook-f"></i></a>
          <a href="#" className="hover:text-primary transition-colors"><i className="fab fa-linkedin-in"></i></a>
          <a href="#" className="hover:text-primary transition-colors"><i className="fab fa-instagram"></i></a>
        </div>
      </div>
    </div>
  );
}
