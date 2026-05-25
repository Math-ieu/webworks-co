import LanguageSwitcher from "./LanguageSwitcher";
import type { Locale } from "@/i18n/config";

const copy = {
  fr: {
    experience: "5 ans d'expérience",
  },
  en: {
    experience: "5 years of experience",
  },
} as const;

interface TopbarProps {
  locale: Locale;
}

export default function Topbar({ locale }: TopbarProps) {
  const t = copy[locale];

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
            {t.experience}
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <LanguageSwitcher locale={locale} size="sm" tone="dark" />
          <a href="#" className="hover:text-primary transition-colors"><i className="fab fa-facebook-f"></i></a>
          <a href="#" className="hover:text-primary transition-colors"><i className="fab fa-linkedin-in"></i></a>
          <a href="#" className="hover:text-primary transition-colors"><i className="fab fa-instagram"></i></a>
        </div>
      </div>
    </div>
  );
}
