import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Phone, MapPin, Menu, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { otherLocaleHref } from "@/lib/locale";
import { BOOKING_URL } from "@/lib/booking";
import logo from "@/assets/logo.svg";

const Header = () => {
  const { lang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const otherHref = otherLocaleHref(lang === "en", location.pathname, location.search, location.hash);
  const otherLang = lang === "en" ? "zh-Hant-TW" : "en";

  const scrollToSection = (sectionId: string) => {
    setMobileOpen(false);
    if (location.pathname === "/") {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/");
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 300);
    }
  };

  const handleHomeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate("/");
    }
  };

  const navItems = [
    { label: "nav.home", action: handleHomeClick },
    { label: "nav.ourOffice", action: () => scrollToSection("welcome-section") },
    { label: "nav.ourTeam", action: () => scrollToSection("our-team") },
    { label: "nav.services", action: () => { setMobileOpen(false); navigate("/services"); window.scrollTo({ top: 0 }); } },
    { label: "nav.faq", action: () => { setMobileOpen(false); navigate("/faq"); window.scrollTo({ top: 0 }); } },
    { label: "nav.contact", action: () => scrollToSection("contact-form") },
  ];

  return (
    <>
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground">
        <div className="container mx-auto flex items-center justify-between px-3 sm:px-4 py-2 text-[11px] sm:text-sm gap-2">
          <div className="flex items-center gap-3 sm:gap-6 min-w-0 flex-1">
            <a href="tel:6042738315" className="flex items-center gap-1 sm:gap-2 hover:text-secondary transition-colors flex-shrink-0">
              <Phone className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              <span className="whitespace-nowrap">604-273-8315</span>
            </a>
            <a
              href="https://maps.app.goo.gl/siy6NG1vN6Ckz9R9"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 hover:text-secondary transition-colors"
            >
              <MapPin className="h-3.5 w-3.5" />
              {t("contact.address")}
            </a>
            {/* Mobile short address */}
            <a
              href="https://maps.app.goo.gl/siy6NG1vN6Ckz9R9"
              target="_blank"
              rel="noopener noreferrer"
              className="sm:hidden flex items-center gap-1 min-w-0 hover:text-secondary transition-colors"
            >
              <MapPin className="h-3 w-3 flex-shrink-0" />
              <span className="truncate">5508 Hollybridge Way, Richmond</span>
            </a>
          </div>
          <div className="hidden sm:flex items-center gap-4 flex-shrink-0">
            <a
              href={otherHref}
              hrefLang={otherLang}
              className="px-3 py-1 rounded border border-primary-foreground/30 hover:bg-primary-foreground/10 transition-colors text-xs font-medium"
            >
              {lang === "en" ? "中文" : "English"}
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm">
        <div className="container mx-auto flex items-center justify-between px-4 py-3">
          <Link to="/" className="flex-shrink-0">
            <img src={logo} alt="Friendly Dental Centre" className="h-10 md:h-12" />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={item.action}
                className="text-sm font-medium transition-colors hover:text-primary text-foreground"
              >
                {t(item.label)}
              </button>
            ))}
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-secondary text-secondary-foreground px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-secondary/90 transition-colors shadow-sm"
            >
              {t("nav.bookNow")}
            </a>
          </nav>

          {/* Mobile controls: language switcher + menu toggle */}
          <div className="lg:hidden flex items-center gap-2">
            <a
              href={otherHref}
              hrefLang={otherLang}
              className="px-2.5 py-1 rounded border border-border hover:bg-muted transition-colors text-xs font-medium text-foreground"
              aria-label="Toggle language"
            >
              {lang === "en" ? "中文" : "EN"}
            </a>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2" aria-label="Toggle menu">
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-background border-t border-border">
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-3">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={item.action}
                  className="py-2 text-sm font-medium text-foreground text-left"
                >
                  {t(item.label)}
                </button>
              ))}
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 bg-secondary text-secondary-foreground text-center px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-secondary/90 transition-colors"
              >
                {t("nav.bookNow")}
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
