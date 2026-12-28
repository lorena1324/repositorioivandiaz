export type Lang = "es" | "en";

export interface Translation {
  nav: {
    about: string;
    portfolio: string;
    services: string;
    contact: string;
    openMenu: string;
  };
  about: {
    role: string;
    expPre: string;
    expYears: string;
    expPost: string;
    invite: string;
    cta: string;
    portraitAlt: string;
  };
  services: {
    heading: string;
    consult: string;
    items: {
      fotografia: { title: string; description: string; whatsapp: string };
      audiovisual: { title: string; description: string; whatsapp: string };
      community: { title: string; description: string; whatsapp: string };
    };
  };
  projects: {
    heading: string;
  };
  brands: {
    heading: string;
  };
  categories: Record<
    | "retrato"
    | "producto"
    | "marcas"
    | "naturaleza"
    | "eventos"
    | "documental"
    | "espacios",
    string
  >;
  footer: {
    heading: string;
    subtitlePre: string;
    subtitleBold: string;
    location: string;
    locationValue: string;
    social: string;
    contact: string;
    sendMail: string;
    rights: string;
  };
  portfolio: {
    heading: string;
    description: string;
    photo: string;
    photos: string;
    video: string;
    videos: string;
    prev: string;
    next: string;
    close: string;
    imageAlt: string;
  };
  whatsapp: {
    message: string;
    ariaLabel: string;
  };
}

export const translations: Record<Lang, Translation> = {
  es: {
    nav: {
      about: "Sobre Mí",
      portfolio: "Portafolio",
      services: "Servicios",
      contact: "Contacto",
      openMenu: "Abrir menú",
    },
    about: {
      role: "Fotógrafo & Realizador Audiovisual",
      expPre: "Con más de ",
      expYears: "5 años de experiencia",
      expPost:
        ", a través de la imagen construyo historias, espacios y conceptos que comunican con intención.",
      invite:
        "Te invito a conocer mi trabajo y a crear juntos tu próximo proyecto.",
      cta: "Hablemos",
      portraitAlt: "Iván Díaz - Retrato",
    },
    services: {
      heading: "SERVICIOS",
      consult: "Consultar",
      items: {
        fotografia: {
          title: "Fotografía Profesional",
          description:
            "Sesiones de fotografía profesional para plasmar tus ideas en imágenes claras y de alto impacto.",
          whatsapp:
            "Hola, estoy interesado/a en el servicio de Fotografía Profesional. Me gustaría conocer más detalles y disponibilidad.",
        },
        audiovisual: {
          title: "Producción Audiovisual",
          description:
            "Videos profesionales optimizados para redes sociales y comunicación de marca.",
          whatsapp:
            "Hola, me interesa el servicio de Producción Audiovisual. ¿Podrías darme más información sobre paquetes y precios?",
        },
        community: {
          title: "Community Management",
          description:
            "Gestión de redes sociales para fortalecer tu presencia digital.",
          whatsapp:
            "Hola, quisiera información sobre el servicio de Community Management. ¿Cómo funciona y qué incluye?",
        },
      },
    },
    projects: {
      heading: "PORTAFOLIO",
    },
    brands: {
      heading: "EXPERIENCIAS AUDIOVISUALES",
    },
    categories: {
      retrato: "RETRATO",
      producto: "MARCAS",
      marcas: "MARCAS",
      naturaleza: "NATURALEZA",
      eventos: "EVENTOS",
      documental: "DOCUMENTAL",
      espacios: "ESPACIOS",
    },
    footer: {
      heading: "¿Seguimos en contacto?",
      subtitlePre: "Si te gustó mi trabajo, hablemos y construyamos juntos",
      subtitleBold: "tu próximo proyecto.",
      location: "Ubicación",
      locationValue: "Bogotá, Colombia",
      social: "Socials",
      contact: "Contacto",
      sendMail: "Enviar correo",
      rights: "TODOS LOS DERECHOS RESERVADOS",
    },
    portfolio: {
      heading: "PORTAFOLIO",
      description:
        "Una colección de trabajos que reflejan mi trayectoria en la fotografía y producción audiovisual.",
      photo: "fotografía",
      photos: "fotografías",
      video: "video",
      videos: "videos",
      prev: "Anterior",
      next: "Siguiente",
      close: "Cerrar",
      imageAlt: "Imagen del portafolio",
    },
    whatsapp: {
      message: "Hola, me gustaría obtener más información",
      ariaLabel: "Contactar por WhatsApp",
    },
  },
  en: {
    nav: {
      about: "About Me",
      portfolio: "Portfolio",
      services: "Services",
      contact: "Contact",
      openMenu: "Open menu",
    },
    about: {
      role: "Photographer & Audiovisual Producer",
      expPre: "With over ",
      expYears: "5 years of experience",
      expPost:
        ", through imagery I craft stories, spaces and concepts that communicate with intention.",
      invite:
        "I invite you to explore my work and create your next project together.",
      cta: "GET IN TOUCH",
      portraitAlt: "Iván Díaz - Portrait",
    },
    services: {
      heading: "SERVICES",
      consult: "GET IN TOUCH",
      items: {
        fotografia: {
          title: "Professional Photography",
          description:
            "Professional photo sessions to turn your ideas into clear, high-impact images.",
          whatsapp:
            "Hi, I'm interested in the Professional Photography service. I'd like to know more details and availability.",
        },
        audiovisual: {
          title: "Audiovisual Production",
          description:
            "Professional videos optimized for social media and brand communication.",
          whatsapp:
            "Hi, I'm interested in the Audiovisual Production service. Could you give me more information about packages and pricing?",
        },
        community: {
          title: "Community Management",
          description:
            "Social media management to strengthen your digital presence.",
          whatsapp:
            "Hi, I'd like information about the Community Management service. How does it work and what does it include?",
        },
      },
    },
    projects: {
      heading: "PORTFOLIO",
    },
    brands: {
      heading: "AUDIOVISUAL EXPERIENCES",
    },
    categories: {
      retrato: "PORTRAIT",
      producto: "BRANDING",
      marcas: "BRANDS",
      naturaleza: "NATURE",
      eventos: "EVENTS",
      documental: "DOCUMENTARY",
      espacios: "SPACES",
    },
    footer: {
      heading: "Got a Project in Mind?",
      subtitlePre: "If you liked my work, let's talk and build",
      subtitleBold: "your next project together.",
      location: "Location",
      locationValue: "Bogotá, Colombia",
      social: "Socials",
      contact: "Contact",
      sendMail: "Send email",
      rights: "ALL RIGHTS RESERVED",
    },
    portfolio: {
      heading: "PORTFOLIO",
      description:
        "A collection of works that reflect my journey in photography and audiovisual production.",
      photo: "photo",
      photos: "photos",
      video: "video",
      videos: "videos",
      prev: "Previous",
      next: "Next",
      close: "Close",
      imageAlt: "Portfolio image",
    },
    whatsapp: {
      message: "Hi, I'd like to get more information",
      ariaLabel: "Contact via WhatsApp",
    },
  },
};
