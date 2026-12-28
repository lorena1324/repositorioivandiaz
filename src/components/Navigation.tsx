import { useEffect, useState } from "react";

import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage } from "@/i18n/LanguageProvider";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { lang, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const navItems = [
    { label: t.nav.about, href: `/${lang}#about` },
    { label: t.nav.portfolio, href: `/${lang}/portafolio` },
    { label: t.nav.services, href: `/${lang}#servicios` },
    { label: t.nav.contact, href: `/${lang}#contact` },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-background/90 backdrop-blur-md py-4 `}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 flex justify-between items-center">
        {/* Logo */}
        <a
          href={`/${lang}`}
          className="flex items-center hover:opacity-80 transition-opacity duration-300"
        >
          <img src="/logo.webp" alt="Logo" className="h-8 md:h-10 w-auto" />
        </a>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-12">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm tracking-[0.15em] text-muted-foreground hover:text-primary transition-colors duration-300 relative group"
            >
              {item.label.toUpperCase()}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary transition-all duration-300 group-hover:w-full" />
            </a>
          ))}

          {/* Language Selector - Desktop */}
          <LanguageSwitcher />
        </div>

        {/* Mobile Controls */}
        <div className="md:hidden flex items-center gap-4">
          {/* Language Selector - Mobile */}
          <LanguageSwitcher className="px-2.5" />

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={t.nav.openMenu}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            className="flex flex-col gap-1.5"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span className="w-6 h-px bg-foreground" />
            <span className="w-6 h-px bg-foreground" />
            <span className="w-6 h-px bg-foreground" />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isMenuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 pt-4 pb-6 flex flex-col gap-4 bg-background/95 backdrop-blur-md">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm tracking-[0.15em] text-muted-foreground hover:text-primary transition-colors duration-300"
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label.toUpperCase()}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
