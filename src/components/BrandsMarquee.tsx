import { useLanguage } from "@/i18n/LanguageProvider";

const logos = Array.from({ length: 10 }, (_, i) => `/marcas/${i + 1}.png`);

const LogoTrack = ({ ariaHidden = false }: { ariaHidden?: boolean }) => (
  <ul
    aria-hidden={ariaHidden}
    className="flex shrink-0 items-center gap-12 pr-12 md:gap-20 md:pr-20"
  >
    {logos.map((src, i) => (
      <li key={i} className="shrink-0">
        <img
          src={src}
          alt="Marca"
          className="h-12 w-auto object-contain opacity-80 transition-opacity duration-300 hover:opacity-100 md:h-16 lg:h-20"
          loading="lazy"
          draggable={false}
        />
      </li>
    ))}
  </ul>
);

const BrandsMarquee = () => {
  const { t } = useLanguage();

  return (
    <section className="overflow-hidden py-16 md:py-24">
      <div className="mx-auto mb-10 max-w-7xl px-6 md:mb-14 md:px-12 lg:px-24">
        <h2 className="text-left text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
          {t.brands.heading}
        </h2>
      </div>

      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          <LogoTrack />
          <LogoTrack ariaHidden />
        </div>
      </div>
    </section>
  );
};

export default BrandsMarquee;
