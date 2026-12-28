import { useEffect, useState } from "react";

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      {/* Renderiza un video diferente según el ancho de la pantalla */}
      {/* Desktop video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover hidden md:block"
      >
        <source src="/video.mp4" type="video/mp4" />
      </video>
      {/* Mobile video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-contain landscape:object-contain block md:hidden"
      >
        <source src="/video-sm.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0" />

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* <span className="text-primary text-sm tracking-[0.3em] uppercase mb-6 block font-subtitle">
            //FOTÓGRAFO & REALIZADOR AUDIOVISUAL
          </span> */}
        </div>

        {/* <h1
          className={`text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight mb-8 transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          IVÁN
          <br />
          <span className="font-bold">DÍAZ</span>
        </h1>

        <div
          className={`transition-all duration-1000 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-muted-foreground text-lg md:text-xl max-w-md mx-auto font-light font-subtitle">
            Capturando momentos que cuentan historias
          </p>
        </div> */}
      </div>

      {/* Scroll Indicator */}
      <div
        className={`absolute bottom-12 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-700 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="flex flex-col items-center">
          <svg
            className="animate-bounce"
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ color: "var(--primary)" }}
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
