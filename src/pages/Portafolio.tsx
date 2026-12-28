import { ArrowUp, Camera, ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import FooterSection from "@/components/FooterSection";
import Navigation from "@/components/Navigation";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { Translation } from "@/i18n/translations";

type CategoryKey = keyof Translation["categories"];

interface PortfolioItem {
  type: "image" | "video";
  src: string;
  youtubeId?: string;
}

interface PortfolioCategory {
  id: CategoryKey;
  title: string;
  slug: string;
  images: string[];
  items?: PortfolioItem[];
}

const categories: PortfolioCategory[] = [
  {
    id: "retrato",
    title: "RETRATO",
    slug: "retrato",
    images: Array.from(
      { length: 12 },
      (_, i) => `/portafolio/retrato/${i + 1}.webp`
    ),
  },
  {
    id: "producto",
    title: "PRODUCTO",
    slug: "producto",
    images: [
      ...Array.from(
        { length: 11 },
        (_, i) => `/portafolio/producto/${i + 1}.webp`
      ),
    ],
    items: [
      {
        type: "video",
        src: "https://youtube.com/shorts/uRf8l03QnU8?feature=share",
        youtubeId: "uRf8l03QnU8",
      },
      {
        type: "video",
        src: "https://youtube.com/shorts/TbLsAwUf8ww?feature=share",
        youtubeId: "TbLsAwUf8ww",
      },
      {
        type: "video",
        src: "https://youtube.com/shorts/Uu1qdlLMAG8?feature=share",
        youtubeId: "Uu1qdlLMAG8",
      },
      {
        type: "video",
        src: "https://www.youtube.com/watch?v=eJqsXneDMkg&t=7s",
        youtubeId: "eJqsXneDMkg",
      },
      ...Array.from(
        { length: 11 },
        (_, i) => ({
          type: "image" as const,
          src: `/portafolio/producto/${i + 1}.webp`,
        })
      ),

    ],
  },
  /* Marcas (videos) — oculta temporalmente
  {
    id: "marcas",
    title: "MARCAS",
    slug: "marcas",
    images: [],
    items: [
      {
        type: "video",
        src: "https://youtube.com/shorts/uRf8l03QnU8?feature=share",
        youtubeId: "uRf8l03QnU8",
      },
      {
        type: "video",
        src: "https://youtube.com/shorts/TbLsAwUf8ww?feature=share",
        youtubeId: "TbLsAwUf8ww",
      },
      {
        type: "video",
        src: "https://youtube.com/shorts/Uu1qdlLMAG8?feature=share",
        youtubeId: "Uu1qdlLMAG8",
      },
      {
        type: "video",
        src: "https://www.youtube.com/watch?v=eJqsXneDMkg&t=7s",
        youtubeId: "eJqsXneDMkg",
      },
    ],
  },
  */
  {
    id: "eventos",
    title: "EVENTOS",
    slug: "eventos",
    images: Array.from(
      { length: 14 },
      (_, i) => `/portafolio/eventos/${i + 1}.webp`
    ),

    items: [
      {
        type: "video",
        src: "https://youtu.be/Z8KTSlXkFi0",
        youtubeId: "Z8KTSlXkFi0",
      },
      {
        type: "video",
        src: "https://www.youtube.com/watch?v=MHZYdi35otM&t=3s",
        youtubeId: "MHZYdi35otM",
      },
      {
        type: "video",
        src: "https://youtu.be/0ZqG-q_0u2k",
        youtubeId: "0ZqG-q_0u2k",
      },
      {
        type: "video",
        src: "https://youtube.com/shorts/Lm9xIgUFdoY?feature=share",
        youtubeId: "Lm9xIgUFdoY",
      },
      ...Array.from(
        { length: 14 },
        (_, i) => ({
          type: "image" as const,
          src: `/portafolio/eventos/${i + 1}.webp`,
        })
      ),
    ],
  },
  {
    id: "naturaleza",
    title: "NATURALEZA",
    slug: "naturaleza",
    images: Array.from(
      { length: 12 },
      (_, i) => `/portafolio/naturaleza/${i + 1}.webp`
    ),
    items: [
      ...Array.from(
        { length: 12 },
        (_, i) => ({
          type: "image" as const,
          src: `/portafolio/naturaleza/${i + 1}.webp`,
        })
      ),
    ],
  },
  /* Documental y Espacios — ocultas temporalmente
  {
    id: "documental",
    title: "DOCUMENTAL",
    slug: "documental",
    images: [
      `/portafolio/documental/1.webp`,
      `/portafolio/documental/2.webp`,
      `/portafolio/documental/4.webp`,
      `/portafolio/documental/5.webp`,
      `/portafolio/documental/6.webp`,
      `/portafolio/documental/7.webp`,
      `/portafolio/documental/8.webp`,
      `/portafolio/documental/9.webp`,
      `/portafolio/documental/10.webp`,
      `/portafolio/documental/11.webp`,
      `/portafolio/documental/12.webp`,
      `/portafolio/documental/13.webp`,
    ],
    items: [
      {
        type: "video",
        src: "https://youtu.be/0ZqG-q_0u2k",
        youtubeId: "0ZqG-q_0u2k",
      },
      { type: "image" as const, src: `/portafolio/documental/1.webp` },
      { type: "image" as const, src: `/portafolio/documental/2.webp` },
      { type: "image" as const, src: `/portafolio/documental/3.webp` },
      { type: "image" as const, src: `/portafolio/documental/4.webp` },
      { type: "image" as const, src: `/portafolio/documental/5.webp` },
      { type: "image" as const, src: `/portafolio/documental/6.webp` },
      { type: "image" as const, src: `/portafolio/documental/7.webp` },
      { type: "image" as const, src: `/portafolio/documental/8.webp` },
      { type: "image" as const, src: `/portafolio/documental/9.webp` },
      { type: "image" as const, src: `/portafolio/documental/10.webp` },
      { type: "image" as const, src: `/portafolio/documental/11.webp` },
      { type: "image" as const, src: `/portafolio/documental/12.webp` },
      { type: "image" as const, src: `/portafolio/documental/13.webp` },
    ],
  },
  {
    id: "espacios",
    title: "ESPACIOS",
    slug: "espacios",
    images: [
      `/portafolio/espacios/1.webp`,
      `/portafolio/espacios/2.webp`,
      `/portafolio/espacios/3.webp`,
      `/portafolio/espacios/3_.webp`,
      `/portafolio/espacios/4.webp`,
      `/portafolio/espacios/5.webp`,
      `/portafolio/espacios/6.webp`,
      `/portafolio/espacios/7.webp`,
      `/portafolio/espacios/8.webp`,
      `/portafolio/espacios/9.webp`,
    ],
    items: [
      {
        type: "video",
        src: "https://youtu.be/z_6Fdo6YYBo",
        youtubeId: "z_6Fdo6YYBo",
      },
      { type: "image" as const, src: `/portafolio/espacios/1.webp` },
      { type: "image" as const, src: `/portafolio/espacios/2.webp` },
      { type: "image" as const, src: `/portafolio/espacios/3.webp` },
      { type: "image" as const, src: `/portafolio/espacios/3_.webp` },
      { type: "image" as const, src: `/portafolio/espacios/4.webp` },
      { type: "image" as const, src: `/portafolio/espacios/5.webp` },
      { type: "image" as const, src: `/portafolio/espacios/6.webp` },
      { type: "image" as const, src: `/portafolio/espacios/7.webp` },
      { type: "image" as const, src: `/portafolio/espacios/8.webp` },
      { type: "image" as const, src: `/portafolio/espacios/9.webp` },
    ],
  },
  */
];

const PortfolioImage = ({
  src,
  index,
  categoryId,
  onClick,
  className = "",
}: {
  src: string;
  index: number;
  categoryId: string;
  onClick: () => void;
  className?: string;
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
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

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleImageLoad = () => {
    setIsLoaded(true);
  };

  return (
    <div
      ref={ref}
      onClick={onClick}
      className={`group relative overflow-hidden transition-all duration-700 cursor-pointer ${className} ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      style={{ transitionDelay: `${index * 50}ms` }}
    >
      <div className="relative w-full">
        <img
          ref={imgRef}
          src={src}
          alt={`${categoryId} ${index + 1}`}
          className={`w-full h-auto object-contain block transition-all duration-700 ${isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-110"
            } group-hover:scale-105`}
          onLoad={handleImageLoad}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 pointer-events-none">
          <div className="flex items-center gap-2 text-sm text-foreground">
            <Camera className="w-4 h-4" />
            <span className="font-medium">
              {t.categories[categoryId as CategoryKey]}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

const PortfolioVideo = ({
  youtubeId,
  index,
  categoryId,
  onClick,
  className = "",
}: {
  youtubeId: string;
  index: number;
  categoryId: string;
  onClick: () => void;
  className?: string;
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  const thumbnailUrl = `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`;

  return (
    <div
      ref={ref}
      onClick={onClick}
      className={`group relative overflow-hidden rounded-lg bg-muted transition-all duration-700 cursor-pointer ${className} ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      style={{ transitionDelay: `${index * 50}ms` }}
    >
      <div className="relative w-full aspect-video">
        <img
          src={thumbnailUrl}
          alt={`${categoryId} video ${index + 1}`}
          className={`w-full h-full object-cover transition-all duration-700 ${isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-110"
            } group-hover:scale-105`}
          onLoad={() => setIsLoaded(true)}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="rounded-full bg-primary/90 p-4 group-hover:bg-primary transition-colors duration-300">
            <Play className="w-8 h-8 text-primary-foreground fill-primary-foreground ml-1" />
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 pointer-events-none">
          <div className="flex items-center gap-2 text-sm text-foreground">
            <Play className="w-4 h-4" />
            <span className="font-medium">VIDEO</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const PortfolioSection = ({
  category,
  index,
  onImageClick,
}: {
  category: PortfolioCategory;
  index: number;
  onImageClick: (src: string, categoryId: string) => void;
}) => {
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

  // Separate videos and images
  const videos = category.items?.filter((item) => item.type === "video" && item.youtubeId) || [];
  const allImages = category.items
    ? category.items.filter((item) => item.type === "image")
    : category.images.map((src) => ({ type: "image" as const, src }));

  // Calculate how many images to show alongside videos in the grid row
  // Each video takes 2 cols out of 4, so remaining cols = 4 - (videos * 2)
  // But we need to handle multiple rows: each row has 4 cols
  // For simplicity: if 1 video, add 2 images; if 2 videos, add 0 images (row is full)
  const videosColsUsed = videos.length * 2;
  const remainingCols = videos.length > 0 ? (4 - (videosColsUsed % 4)) % 4 : 0;
  const gridImages = allImages.slice(0, remainingCols);
  const masonryImages = allImages.slice(remainingCols);

  return (
    <section
      id={category.slug}
      ref={sectionRef}
      className="min-h-screen py-24 px-6 md:px-12 lg:px-24 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div
          className={`mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
        >
          <div className="flex items-center gap-4 mb-4">
            {/* <span className="text-primary text-sm tracking-[0.3em] font-mono">
              {String(index + 1).padStart(2, "0")}//
            </span> */}
            <div className="h-px flex-1 bg-border" />
          </div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            {t.categories[category.id]}
          </h2>
          <p className="text-muted-foreground mt-4 text-lg">
            {(() => {
              const photoCount = category.items
                ? category.items.filter((i) => i.type === "image").length
                : category.images.length;
              const videoCount = category.items
                ? category.items.filter((i) => i.type === "video").length
                : 0;
              const photoLabel =
                photoCount === 1 ? t.portfolio.photo : t.portfolio.photos;
              const videoLabel =
                videoCount === 1 ? t.portfolio.video : t.portfolio.videos;
              const parts: string[] = [];
              if (photoCount > 0)
                parts.push(`${photoCount} ${photoLabel}`);
              if (videoCount > 0)
                parts.push(`${videoCount} ${videoLabel}`);
              return parts.join(", ");
            })()}
          </p>
        </div>

        {/* Videos Grid with companion images - Only if there are videos */}
        {videos.length > 0 && (
          <div
            className={`grid grid-cols-2 md:grid-cols-4 gap-6 mb-6 items-start transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"
              }`}
          >
            {videos.map((video, videoIndex) => (
              <PortfolioVideo
                key={`${category.id}-video-${videoIndex}`}
                youtubeId={video.youtubeId!}
                index={videoIndex}
                categoryId={category.id}
                onClick={() => onImageClick(video.src, category.id)}
                className="col-span-2"
              />
            ))}
            {/* Fill remaining columns with images */}
            {gridImages.map((image, imgIndex) => (
              <PortfolioImage
                key={`${category.id}-grid-img-${imgIndex}`}
                src={image.src}
                index={videos.length + imgIndex}
                categoryId={category.id}
                onClick={() => onImageClick(image.src, category.id)}
                className="col-span-1"
              />
            ))}
          </div>
        )}

        {/* Images Masonry Grid */}
        <div
          className={`columns-2 md:columns-3 xl:columns-4 gap-6 transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"
            }`}
        >
          {masonryImages.map((image, imgIndex) => (
            <PortfolioImage
              key={`${category.id}-img-${imgIndex}`}
              src={image.src}
              index={imgIndex}
              categoryId={category.id}
              onClick={() => onImageClick(image.src, category.id)}
              className="break-inside-avoid mb-4"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <Button
      onClick={scrollToTop}
      size="icon"
      className={`fixed bottom-24 right-6 z-40 rounded-full shadow-lg transition-all duration-300 ${isVisible
        ? "opacity-100 translate-y-0"
        : "opacity-0 translate-y-10 pointer-events-none"
        }`}
    >
      <ArrowUp className="w-5 h-5" />
    </Button>
  );
};

const CategoryNavigation = () => {
  const [activeSection, setActiveSection] = useState("retrato");
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const sections = categories.map((cat) => cat.slug);
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Check scroll position to show/hide arrows
  const updateScrollButtons = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener("scroll", updateScrollButtons);
      updateScrollButtons();
      return () => container.removeEventListener("scroll", updateScrollButtons);
    }
  }, []);

  const scrollCategories = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 200;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const scrollToSection = (slug: string) => {
    const element = document.getElementById(slug);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className="fixed top-16 left-0 right-0 z-40 bg-background/80 backdrop-blur-md border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative">
        {/* Left Arrow - Mobile Only */}
        <button
          onClick={() => scrollCategories("left")}
          className={`md:hidden absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-background/90 backdrop-blur-sm rounded-full p-1.5 shadow-md border border-border transition-all duration-300 ${canScrollLeft ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          aria-label="Scroll left"
        >
          <ChevronLeft className="h-5 w-5 text-foreground" />
        </button>

        <div
          ref={scrollContainerRef}
          className="flex items-center gap-2 overflow-x-auto py-4 scrollbar-hide px-6 md:px-0"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => scrollToSection(category.slug)}
              className={`px-4 py-2 text-sm font-medium transition-all duration-300 whitespace-nowrap ${activeSection === category.slug
                ? "text-[#b32255] border-b-2 border-[#b32255]"
                : "text-muted-foreground hover:text-foreground"
                }`}
            >
              {t.categories[category.id]}
            </button>
          ))}
        </div>

        {/* Right Arrow - Mobile Only */}
        <button
          onClick={() => scrollCategories("right")}
          className={`md:hidden absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-background/90 backdrop-blur-sm rounded-full p-1.5 shadow-md border border-border transition-all duration-300 ${canScrollRight ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          aria-label="Scroll right"
        >
          <ChevronRight className="h-5 w-5 text-foreground" />
        </button>
      </div>
    </nav>
  );
};

const Portafolio = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const { t } = useLanguage();

  // Get all items from the current category for navigation
  const getCurrentCategoryItems = (): PortfolioItem[] => {
    if (!selectedCategory) return [];
    const category = categories.find((cat) => cat.id === selectedCategory);
    if (!category) return [];

    // Return items if available, otherwise convert images to items
    if (category.items) {
      return category.items;
    }
    return category.images.map((src) => ({ type: "image" as const, src }));
  };

  useEffect(() => {
    // Scroll to section if hash is present in URL
    const hash = window.location.hash.slice(1);
    if (hash) {
      setTimeout(() => {
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    }
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedImage) return;

      if (e.key === "ArrowLeft") {
        handlePrevious();
      } else if (e.key === "ArrowRight") {
        handleNext();
      } else if (e.key === "Escape") {
        handleCloseModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage, currentIndex, selectedCategory]);

  const handleImageClick = (src: string, categoryId: string) => {
    const category = categories.find((cat) => cat.id === categoryId);
    const items = category?.items || category?.images.map((s) => ({ type: "image" as const, src: s })) || [];
    const item = items.find((i) => i.src === src);
    const index = items.findIndex((i) => i.src === src);

    setSelectedImage(src);
    setSelectedCategory(categoryId);
    setSelectedItem(item || null);
    setCurrentIndex(index >= 0 ? index : 0);
  };

  const handlePrevious = () => {
    const items = getCurrentCategoryItems();
    if (items.length === 0) return;

    const newIndex = currentIndex > 0 ? currentIndex - 1 : items.length - 1;
    const newItem = items[newIndex];
    setCurrentIndex(newIndex);
    setSelectedImage(newItem.src);
    setSelectedItem(newItem);
  };

  const handleNext = () => {
    const items = getCurrentCategoryItems();
    if (items.length === 0) return;

    const newIndex = currentIndex < items.length - 1 ? currentIndex + 1 : 0;
    const newItem = items[newIndex];
    setCurrentIndex(newIndex);
    setSelectedImage(newItem.src);
    setSelectedItem(newItem);
  };

  const handleCloseModal = () => {
    setSelectedImage(null);
    setSelectedCategory(null);
    setSelectedItem(null);
    setCurrentIndex(0);
  };

  const isYouTubeUrl = (url: string) => {
    return url.includes("youtube.com") || url.includes("youtu.be");
  };

  const getYouTubeEmbedUrl = (url: string) => {
    // Handle shorts
    if (url.includes("/shorts/")) {
      const match = url.match(/\/shorts\/([a-zA-Z0-9_-]+)/);
      if (match) {
        return `https://www.youtube.com/embed/${match[1]}`;
      }
    }
    // Handle regular videos
    const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]+)/);
    if (match) {
      return `https://www.youtube.com/embed/${match[1]}`;
    }
    return url;
  };

  return (
    <main className="bg-background text-foreground min-h-screen">
      <Navigation />
      <CategoryNavigation />

      {/* Hero Section */}
      <section className="pt-44 pb-16 px-6 md:px-12 lg:px-32 lg:pt-48">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6">
            {t.portfolio.heading}
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto text-balance">
            {t.portfolio.description}
          </p>
        </div>
      </section>

      {/* Portfolio Sections */}
      {categories.map((category, index) => (
        <PortfolioSection
          key={category.id}
          category={category}
          index={index}
          onImageClick={handleImageClick}
        />
      ))}

      {/* Image/Video Modal */}
      <Dialog
        open={!!selectedImage}
        onOpenChange={(open) => !open && handleCloseModal()}
      >
        <DialogContent className="w-[95vw] max-w-5xl h-[95vh] p-0 bg-black/95 border-none [&>button]:hidden">
          <div className="relative w-full h-full flex items-center justify-center p-4">
            {/* Previous Button */}
            <button
              onClick={handlePrevious}
              className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 rounded-full bg-black/50 hover:bg-black/70 p-2 md:p-3 text-white transition-colors z-50"
              aria-label={t.portfolio.prev}
            >
              <ChevronLeft className="h-6 w-6 md:h-8 md:w-8" />
            </button>

            {/* Content */}
            {selectedImage && isYouTubeUrl(selectedImage) ? (
              <div className="w-full h-full flex items-center justify-center px-12 md:px-16">
                <iframe
                  src={getYouTubeEmbedUrl(selectedImage)}
                  className="w-full max-w-4xl aspect-video rounded-lg"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              selectedImage && (
                <img
                  src={selectedImage}
                  alt={
                    selectedCategory
                      ? t.categories[selectedCategory as CategoryKey]
                      : t.portfolio.imageAlt
                  }
                  className="max-w-full max-h-[85vh] object-contain px-12 md:px-16"
                />
              )
            )}

            {/* Next Button */}
            <button
              onClick={handleNext}
              className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 rounded-full bg-black/50 hover:bg-black/70 p-2 md:p-3 text-white transition-colors z-50"
              aria-label={t.portfolio.next}
            >
              <ChevronRight className="h-6 w-6 md:h-8 md:w-8" />
            </button>

            {/* Close Button */}
            <button
              onClick={handleCloseModal}
              className="absolute right-4 top-4 rounded-full bg-black/50 hover:bg-black/70 p-2 text-white transition-colors z-50"
              aria-label={t.portfolio.close}
            >
              <X className="h-6 w-6" />
            </button>

            {/* Counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 px-4 py-2 rounded-full text-white text-sm font-medium">
              {currentIndex + 1} / {getCurrentCategoryItems().length}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <ScrollToTop />
      <section id="contact">
        <FooterSection />
      </section>
    </main>
  );
};

export default Portafolio;
