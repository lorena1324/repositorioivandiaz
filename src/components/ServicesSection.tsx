import { useEffect, useRef, useState } from "react";

import { useLanguage } from "@/i18n/LanguageProvider";
import type { Translation } from "@/i18n/translations";

type ServiceKey = keyof Translation["services"]["items"];

interface Service {
  id: string;
  key: ServiceKey;
  image: string;
}

const services: Service[] = [
  {
    id: "01",
    key: "fotografia",
    image: "/servicios/fotografia-profesional.webp",
  },
  {
    id: "02",
    key: "audiovisual",
    image: "/servicios/produccion-audiovisual.webp",
  },
  {
    id: "03",
    key: "community",
    image: "/servicios/community-management.webp",
  },
];

const ServiceCard = ({
  service,
  index,
}: {
  service: Service;
  index: number;
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();
  const content = t.services.items[service.key];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleWhatsAppClick = () => {
    const phoneNumber = "573002339383";
    const encodedMessage = encodeURIComponent(content.whatsapp);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div
      ref={ref}
      className={`group transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div className="border border-border/50 overflow-hidden hover:border-primary transition-colors duration-500 h-full flex flex-col bg-card">
        {/* Image Section */}
        <div className="relative aspect-video overflow-hidden">
          <img
            src={service.image}
            alt={content.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
        </div>

        {/* Content Section */}
        <div className="p-8 md:p-10 flex flex-col flex-grow">
          <h3 className="text-2xl md:text-3xl font-bold tracking-wide mb-4">
            {content.title}
          </h3>
          <p className="text-muted-foreground text-balance leading-relaxed mb-8 flex-grow">
            {content.description}
          </p>
          <button
            onClick={handleWhatsAppClick}
            className="w-full md:w-auto px-8 py-3 border border-primary bg-primary text-primary-foreground hover:bg-primary/90 hover:border-primary/90 transition-all duration-300 text-sm tracking-[0.15em] uppercase font-bold"
          >
            {t.services.consult}
          </button>
        </div>
      </div>
    </div>
  );
};

const ServicesSection = () => {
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div
          className={`mb-20 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            {t.services.heading}
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
