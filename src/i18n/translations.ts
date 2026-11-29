// ============================================================
// TEXTOS DEL SITIO — English / Español
// Para editar cualquier texto del sitio, búscalo aquí por su
// clave (ej: "hero.tagline") y cambia el valor en "en" y/o "es".
// El inglés ("en") es el idioma principal/por defecto del sitio.
// ============================================================

export type Lang = 'en' | 'es'

export interface TranslationShape {
  nav: { photo: string; video: string; branding: string; design: string; about: string; skills: string; contact: string }
  hero: {
    kicker: string
    titleLine1: string
    titleLine2: string
    tagline1: string
    tagline2: string
    ctaWork: string
    ctaContact: string
    location: string
  }
  about: {
    kicker: string
    paragraphs: string[]
    stats: { value: string; label: string }[]
  }
  branding: {
    kicker: string
    heading: string
    intro: string
    viewLarge: string
    brandsLabel: string
    palette: string
    scope: string
  }
  design: {
    kicker: string
    heading: string
    intro: string
  }
  skills: {
    kicker: string
    heading: string
    intro: string
    results: { from: string; to: string; label: string; detail: string }
    levels: { expert: string; advanced: string; proficient: string }
  }
  gallery: {
    kicker: string
    heading: string
    tabAll: string
    empty: string
  }
  video: {
    kicker: string
    heading: string
    empty: string
    emptyHint: string
  }
  contact: {
    kicker: string
    heading: string
    description: string
  }
  footer: {
    rights: string
    location: string
  }
}

export const translations: Record<Lang, TranslationShape> = {
  en: {
    nav: {
      photo: 'Photography',
      video: 'Video',
      branding: 'Branding',
      design: 'Design',
      about: 'About',
      skills: 'Skills',
      contact: 'Contact',
    },
    hero: {
      kicker: 'Isaac Ruiz · Barcelona',
      titleLine1: 'CONTENT',
      titleLine2: 'CREATOR',
      tagline1: 'Visual designer and audiovisual producer,',
      tagline2: 'Mexican, based in Barcelona, Spain.',
      ctaWork: 'View Work',
      ctaContact: 'Contact',
      location: 'Barcelona, Spain',
    },
    about: {
      kicker: 'About me',
      paragraphs: [
        "I'm a Content Creator, visual designer and audiovisual producer from Mexico, currently based in Barcelona, Spain.",
        'Over the past 8 years I have developed projects focused on visual content creation, combining design, photography, video and digital strategy to help brands and businesses communicate effectively.',
        "My approach is about creating content that doesn't just look good, but connects with audiences, strengthens brand identity and drives measurable results.",
      ],
      stats: [
        { value: '8+', label: 'Years of experience' },
        { value: 'UNAM', label: 'Design & Visual Communication' },
        { value: 'BCN', label: 'Barcelona, Spain' },
      ],
    },
    branding: {
      kicker: 'Corporate identity',
      heading: 'Branding',
      intro:
        'Complete brand systems for businesses: logo, color, typography and real-world applications. Pick a brand to explore its book.',
      viewLarge: 'View larger',
      brandsLabel: 'Brands',
      palette: 'Palette',
      scope: 'Scope',
    },
    design: {
      kicker: 'Social media',
      heading: 'Graphic Design',
      intro:
        'Posts and covers designed for social feeds, organized by client and industry.',
    },
    skills: {
      kicker: 'Tools & AI',
      heading: 'Skills',
      intro:
        'Professional creative software, generative AI and automation to produce faster and grow social accounts.',
      results: {
        from: '0',
        to: '150K+',
        label: 'Followers per account',
        detail: 'Two social media accounts, each grown from zero to over 150K followers.',
      },
      levels: {
        expert: 'Expert',
        advanced: 'Advanced',
        proficient: 'Proficient',
      },
    },
    gallery: {
      kicker: 'Portfolio',
      heading: 'Photography',
      tabAll: 'All',
      empty: 'Coming soon',
    },
    video: {
      kicker: 'Audiovisual production',
      heading: 'Video & Reels',
      empty: 'Coming soon',
      emptyHint: 'Add your videos by editing',
    },
    contact: {
      kicker: "Let's work together",
      heading: "Let's talk",
      description:
        "Have a project in mind? I'd love to hear about it. Drop me an email or a WhatsApp message and let's start building something great.",
    },
    footer: {
      rights: 'All rights reserved',
      location: 'Barcelona, Spain',
    },
  },
  es: {
    nav: {
      photo: 'Fotografía',
      video: 'Video',
      branding: 'Branding',
      design: 'Diseño',
      about: 'About',
      skills: 'Habilidades',
      contact: 'Contacto',
    },
    hero: {
      kicker: 'Isaac Ruiz · Barcelona',
      titleLine1: 'CONTENT',
      titleLine2: 'CREATOR',
      tagline1: 'Diseñador visual y productor audiovisual',
      tagline2: 'mexicano, basado en Barcelona, España.',
      ctaWork: 'Ver Trabajo',
      ctaContact: 'Contacto',
      location: 'Barcelona, España',
    },
    about: {
      kicker: 'Sobre mí',
      paragraphs: [
        'Soy Content Creator, diseñador visual y productor audiovisual mexicano, actualmente radicado en Barcelona, España.',
        'Durante los últimos 8 años he desarrollado proyectos enfocados en la creación de contenido visual, combinando diseño, fotografía, video y estrategias digitales para ayudar a marcas y empresas a comunicar de manera efectiva.',
        'Mi enfoque se basa en crear contenido que no solo se vea bien, sino que conecte con las audiencias, fortalezca la identidad de marca y genere resultados medibles.',
      ],
      stats: [
        { value: '8+', label: 'Años de experiencia' },
        { value: 'UNAM', label: 'Diseño y Comunicación Visual' },
        { value: 'BCN', label: 'Barcelona, España' },
      ],
    },
    branding: {
      kicker: 'Identidad corporativa',
      heading: 'Branding',
      intro:
        'Sistemas de marca completos para empresas: logo, color, tipografía y aplicaciones reales. Elige una marca para explorar su book.',
      viewLarge: 'Ver en grande',
      brandsLabel: 'Marcas',
      palette: 'Paleta',
      scope: 'Alcance',
    },
    design: {
      kicker: 'Redes sociales',
      heading: 'Diseño Gráfico',
      intro:
        'Posts y portadas diseñados para el feed, organizados por cliente e industria.',
    },
    skills: {
      kicker: 'Herramientas & IA',
      heading: 'Habilidades',
      intro:
        'Software creativo profesional, IA generativa y automatización para producir más rápido y hacer crecer cuentas.',
      results: {
        from: '0',
        to: '150K+',
        label: 'Seguidores por cuenta',
        detail: 'Dos cuentas de redes sociales, cada una llevada de cero a más de 150 mil seguidores.',
      },
      levels: {
        expert: 'Experto',
        advanced: 'Avanzado',
        proficient: 'Competente',
      },
    },
    gallery: {
      kicker: 'Portafolio',
      heading: 'Fotografía',
      tabAll: 'Todos',
      empty: 'Próximamente',
    },
    video: {
      kicker: 'Producción audiovisual',
      heading: 'Video & Reels',
      empty: 'Próximamente',
      emptyHint: 'Agrega tus videos editando',
    },
    contact: {
      kicker: 'Trabajemos juntos',
      heading: 'Hablemos',
      description:
        '¿Tienes un proyecto en mente? Me encantaría escucharte. Escríbeme por correo o por WhatsApp y empecemos a construir algo increíble.',
    },
    footer: {
      rights: 'Todos los derechos reservados',
      location: 'Barcelona, España',
    },
  },
}
