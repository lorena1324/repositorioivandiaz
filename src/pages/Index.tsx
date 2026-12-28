import AboutSection from "@/components/AboutSection";
import BrandsMarquee from "@/components/BrandsMarquee";
import FooterSection from "@/components/FooterSection";
import HeroSection from "@/components/HeroSection";
import Navigation from "@/components/Navigation";
import ProjectsSection from "@/components/ProjectsSection";
import ServicesSection from "@/components/ServicesSection";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) {
      return;
    }

    const targetId = location.hash.replace("#", "");
    const target = document.getElementById(targetId);

    if (!target) {
      return;
    }

    const navOffset = 96;
    const targetTop =
      target.getBoundingClientRect().top + window.scrollY - navOffset;

    window.scrollTo({ top: targetTop, behavior: "smooth" });
  }, [location.hash]);

  return (
    <main className="bg-background text-foreground min-h-screen">
      <Navigation />

      <HeroSection />

      <section
        id="about"
        className="bg-[url('/bg/sm/1.webp')] md:bg-[url('/bg/1.webp')] bg-cover bg-center bg-no-repeat"
      >
        <AboutSection />
      </section>

      <section
        id="portafolio"
        className="bg-[url('/bg/sm/2.webp')] md:bg-[url('/bg/2.webp')] bg-cover bg-center bg-no-repeat"
      >
        <ProjectsSection />
      </section>

      <BrandsMarquee />

      <section
        id="servicios"
        className="bg-[url('/bg/sm/3.webp')] md:bg-[url('/bg/3.webp')] bg-cover bg-center bg-no-repeat"
      >
        <ServicesSection />
      </section>

      <section id="contact">
        <FooterSection />
      </section>
    </main>
  );
};

export default Index;
