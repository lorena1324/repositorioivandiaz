import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import ivanPortrait from "@/assets/ivan-portrait.webp";
import { useLanguage } from "@/i18n/LanguageProvider";
// import ivanWorking from "@/assets/ivan-working.jpg";

const AboutSection = () => {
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

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-20 md:py-32 px-6 md:px-12 lg:px-24 overflow-x-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-12 lg:gap-16 xl:gap-24 items-center">
          {/* Images - Dual composition */}
          <div
            className={`relative transition-all duration-1000 ${isVisible
              ? "opacity-100 translate-x-0 translate-y-0"
              : "opacity-0 -translate-x-10 -translate-y-10"
              }`}
          >
            {/* Main portrait image */}
            <div className="aspect-[3/4] overflow-hidden w-full max-w-[85%] sm:max-w-[90%] md:max-w-full mx-auto">
              <img
                src={ivanPortrait}
                alt={t.about.portraitAlt}
                className="w-full h-full object-cover transition-all duration-700"
              />
            </div>

            {/* Secondary image - overlapping */}
            {/* <div className="absolute -bottom-4 -right-2 w-24 aspect-[3/4] sm:w-28 sm:-bottom-6 sm:-right-3 md:w-32 md:-bottom-8 md:-right-4 lg:w-48 xl:w-64 xl:-bottom-12 xl:-right-8 overflow-hidden border-2 sm:border-2 md:border-4 border-card shadow-xl md:shadow-2xl">
              <img
                src={ivanWorking}
                alt="Iván Díaz trabajando"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div> */}

            {/* Decorative element */}
            <div className="absolute -top-2 -left-2 w-8 h-8 sm:w-12 sm:h-12 sm:-top-3 sm:-left-3 md:w-16 md:h-16 md:-top-4 md:-left-4 lg:w-24 lg:h-24 xl:w-32 xl:h-32 xl:-top-6 xl:-left-6 border border-muted-foreground/20" />
          </div>

          {/* Content */}
          <div
            className={`transition-all duration-1000 delay-300 md:pl-6 px-9 md:px-0 lg:pl-8 ${isVisible
              ? "opacity-100 translate-x-0 translate-y-0"
              : "opacity-0 translate-x-10 translate-y-10"
              }`}
          >
            {/* Name with strong hierarchy */}
            <h2 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold tracking-tight mb-2 sm:mb-3 md:mb-4">
              IVAN DIAZ
            </h2>

            {/* Title/Role - secondary hierarchy */}
            <p className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl tracking-[0.15em] sm:tracking-[0.2em] text-muted-foreground uppercase mb-4 sm:mb-6 md:mb-8 lg:mb-10 border-l-2 border-primary pl-2 sm:pl-3 md:pl-4 font-subtitle">
              {t.about.role}
            </p>

            {/* Description */}
            <div className="space-y-3 sm:space-y-4 md:space-y-5 lg:space-y-6 text-muted-foreground font-light text-balance leading-relaxed text-xs sm:text-sm md:text-base lg:text-lg">
              <p>
                {t.about.expPre}
                <span className="text-foreground font-medium">
                  {t.about.expYears}
                </span>
                {t.about.expPost}
              </p>
              <p className="text-foreground text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-light italic border-l-2 border-primary pl-2 sm:pl-3 md:pl-4 lg:pl-6">
                {t.about.invite}
              </p>
            </div>

            {/* CTA destacado */}
            <div className="mt-6 sm:mt-8 md:mt-10 lg:mt-12 pt-4 sm:pt-5 md:pt-6 lg:pt-8 border-t border-border">
              <Button
                asChild
                className="group relative overflow-hidden bg-primary hover:bg-primary/90 text-primary-foreground font-bold uppercase tracking-[0.15em] sm:tracking-[0.2em] text-xs sm:text-sm md:text-base px-4 py-3 sm:px-6 sm:py-4 md:px-8 md:py-5 lg:px-10 lg:py-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <a href="#contact" className="inline-flex items-center gap-2 sm:gap-3 md:gap-4">
                  <span>{t.about.cta}</span>
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
