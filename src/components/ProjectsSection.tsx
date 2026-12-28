import { useEffect, useRef, useState } from "react";

import { Link } from "react-router-dom";

import { useLanguage } from "@/i18n/LanguageProvider";
import type { Translation } from "@/i18n/translations";

type CategoryKey = keyof Translation["categories"];

interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  image: string;
  slug: CategoryKey;
}

const projects: Project[] = [
  {
    id: "01",
    number: "01//",
    title: "RETRATO",
    category: "PORTAFOLIO",
    image: "/portafolio/retrato.webp",
    slug: "retrato",
  },
  {
    id: "02",
    number: "02//",
    title: "MARCA",
    category: "PORTAFOLIO",
    image: "/portafolio/2. producto.webp",
    slug: "producto",
  },
  {
    id: "04",
    number: "04//",
    title: "EVENTOS",
    category: "PORTAFOLIO",
    image: "/portafolio/4. eventos.webp",
    slug: "eventos",
  },
  {
    id: "03",
    number: "03//",
    title: "NATURALEZA",
    category: "PORTAFOLIO",
    image: "/portafolio/3. naturaleza.webp",
    slug: "naturaleza",
  },
];

const ProjectCard = ({
  project,
  index,
}: {
  project: Project;
  index: number;
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLAnchorElement>(null);
  const { lang, t } = useLanguage();
  const title = t.categories[project.slug];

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

  return (
    <Link
      to={`/${lang}/portafolio#${project.slug}`}
      ref={ref}
      className={`group block transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
        }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div className="relative overflow-hidden aspect-[4/5]">
        <img
          src={project.image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Título siempre visible en el margen inferior */}
        <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 bg-gradient-to-t from-black via-black to-transparent">
          <h3 className="text-lg md:text-xl font-bold tracking-wide text-foreground text-center">
            {title}
          </h3>
        </div>
      </div>
    </Link>
  );
};

const ProjectsSection = () => {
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
          className={`mb-20 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            {t.projects.heading}
          </h2>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-2 gap-3 md:gap-4">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
