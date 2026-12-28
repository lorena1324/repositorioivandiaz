import { Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { useLanguage } from "@/i18n/LanguageProvider";

const FooterSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const socialLinks = [
    {
      icon: Phone,
      label: "WhatsApp",
      value: "+57 3002339383",
      href: "https://wa.me/573002339383",
    },
    {
      icon: Instagram,
      label: "Instagram",
      href: "https://www.instagram.com/cz.diaz/",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/ivan-d%C3%ADaz-garc%C3%ADa-9404b0298/",
    },
  ];

  const contactLinks = [
    {
      icon: Mail,
      label: "Email",
      value: "ivandiazgfotografia@gmail.com",
      href: "mailto:ivandiazgfotografia@gmail.com",
    },
  ];

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="py-32 px-6 md:px-12 lg:px-24"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div
          className={`mb-20 text-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            {t.footer.heading}
          </h2>
          <p className="text-white text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            {t.footer.subtitlePre} <br />{" "}
            <b> {t.footer.subtitleBold}</b>
          </p>
        </div>

        {/* Main Footer Content */}
        <div
          className={`grid grid-cols-1 md:grid-cols-[1fr_auto_auto_auto] gap-12 md:gap-10 mb-16 transition-all duration-1000 delay-300 md:max-w-6xl md:mx-auto items-start ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
        >
          {/* Logo */}
          <div className="flex flex-col items-center md:items-start">
            <img
              src="/logo-red.webp"
              alt="Logo"
              className="h-16 md:h-20 object-contain w-auto mb-4"
            />
          </div>

          {/* Ubicación */}
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center gap-3 mb-4">
              <MapPin className="w-5 h-5 text-primary" />
              <span className="text-sm tracking-[0.15em] uppercase text-muted-foreground">
                {t.footer.location}
              </span>
            </div>
            <p className="text-foreground">{t.footer.locationValue}</p>
          </div>

          {/* Redes Sociales */}
          <div className="flex flex-col items-center md:items-start">
            <span className="text-sm tracking-[0.15em] uppercase text-muted-foreground mb-4">
              {t.footer.social}
            </span>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 border border-border/50 hover:border-primary transition-colors duration-300 group"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                </a>
              ))}
            </div>
          </div>

          {/* Contacto */}
          <div className="flex flex-col items-center md:items-start">
            <span className="text-sm tracking-[0.15em] uppercase text-muted-foreground mb-4">
              {t.footer.contact}
            </span>
            <div className="flex flex-col gap-3">
              <div className="flex gap-3">
                <a
                  href="mailto:ivanphaudiovisual@gmail.com"
                  className="p-3 border border-border/50 hover:border-primary transition-colors duration-300 group flex items-center gap-2"
                  aria-label={t.footer.sendMail}
                >
                  <Mail className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                  <span className="text-sm text-foreground group-hover:text-primary transition-colors duration-300 select-all">
                    ivanphaudiovisual@gmail.com
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className={`pt-12 border-t border-border transition-all duration-1000 delay-500 ${isVisible ? "opacity-100" : "opacity-0"
            }`}
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-muted-foreground text-sm w-full md:max-w-6xl md:mx-auto">
            <span className="tracking-[0.15em]">IVÁN DÍAZ © 2026</span>
            <span className="tracking-[0.15em]">{t.footer.rights}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
