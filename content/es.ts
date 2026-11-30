import type { LocaleCopy } from "./types";

const es: LocaleCopy = {
  meta: {
    title: "Martin Hacker | Full Stack Developer",
    description:
      "Portfolio de Martin Hacker. Full Stack Developer: sistemas empresariales, productos digitales, integraciones, automatización e inteligencia artificial aplicada.",
    ogTitle: "Martin Hacker — Full Stack Developer",
    siteName: "Martin Hacker",
  },
  nav: {
    skip: "Saltar al contenido",
    work: "Proyectos",
    experience: "Experiencia",
    services: "Servicios",
    about: "Sobre mí",
    contact: "Contacto",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    themeLight: "Activar modo claro",
    themeDark: "Activar modo oscuro",
    localeLabel: "Idioma",
    catalog: "Todos los proyectos",
  },
  hero: {
    eyebrow: "Full Stack Developer",
    name: "Martin Hacker.",
    headline: "Software empresarial, productos digitales e integraciones.",
    lead: "Diseño y desarrollo sistemas internos, APIs, automatización y soluciones de IA aplicada cuando el problema lo pide.",
    ctaWork: "Explorar proyectos",
    ctaContact: "Contacto",
    github: "GitHub",
    linkedin: "LinkedIn",
    cv: "Descargar CV",
  },
  trajectory: {
    title: "Trayectoria",
  },
  work: {
    eyebrow: "Proyectos",
    title: "Trabajo seleccionado",
    moreTitle: "Más proyectos",
    moreLead: "Más proyectos de software, integraciones y automatización.",
    privateCase: "Caso privado",
    privateProject: "Proyecto privado",
    prototype: "Prototipo",
    viewSite: "Ver sitio",
    viewDemo: "Ver demo",
    viewGithub: "Código",
    viewCase: "Ver caso",
    live: "En producción",
    httpNote: "HTTP (sin TLS)",
    catalogTitle: "Proyectos",
    catalogLead:
      "Explorá mis proyectos de desarrollo de software, integraciones, automatización e inteligencia artificial aplicada.",
    back: "Proyectos",
    related: "Otros proyectos",
    contactCta: "Hablemos del siguiente",
    role: "Rol",
    context: "Contexto",
    problem: "Problema",
    solution: "Solución",
    openImage: "Ampliar imagen",
    closeImage: "Cerrar",
    imageOverview: "Vista general",
    imageDesktop: "Escritorio",
    imageMobile: "Móvil",
    filtersLabel: "Filtrar proyectos",
    filterEmpty: "No hay proyectos en esta categoría por ahora.",
    filters: {
      all: "Todos",
      web: "Desarrollo web",
      enterprise: "Software empresarial",
      ai: "Inteligencia artificial",
      integrations: "Integraciones",
      automation: "Automatización",
      ux: "UX/UI",
    },
  },
  experience: {
    title: "Experiencia",
    freelanceTitle: "Independiente",
    freelanceSubtitle: "BereSoft e Inteligencia Legal",
    employment: "Empleo",
    independent: "Independiente",
  },
  services: {
    eyebrow: "Servicios",
    title: "En qué puedo ayudar",
    intro:
      "A partir de trabajo ya entregado: software a medida, integraciones, automatización e inteligencia artificial sobre datos reales del cliente.",
    cta: "Escribime",
  },
  stack: {
    title: "Tecnologías y herramientas",
  },
  about: {
    title: "Sobre mí",
    p1: "Soy Full Stack Developer. Trabajo en software empresarial, aplicaciones web, backend y APIs, con experiencia también en automatización e inteligencia artificial aplicada.",
    p2: "Me interesa entender el problema de negocio antes de proponer la solución técnica: integrar sistemas, reducir fricción operativa y dejar productos mantenibles.",
    education: "Formación",
    languages: "Idiomas",
    languagesValue: "Español (nativo), inglés (avanzado), hebreo (básico)",
    uade: "UADE",
    uadeDetail: "Ingeniería en Informática (2022 — actualidad)",
    ort: "Escuela Técnica ORT",
    ortDetail: "Bachiller en Informática (2017 — 2021)",
    approach: "Enfoque",
    soft: "Comunicación, organización, adaptabilidad, resolución de problemas y trabajo en equipo.",
  },
  contact: {
    title: "¿Construimos algo juntos?",
    lead: "Si hay un producto o un proceso que quieras automatizar o hacer más inteligente, mandame un mensaje.",
    name: "Nombre",
    email: "Email",
    message: "Mensaje",
    send: "Enviar",
    sending: "Enviando…",
    success: "Mensaje enviado. Te respondo a la brevedad.",
    error: "No se pudo enviar. Probá de nuevo o escribime por email.",
    location: "Buenos Aires, Argentina",
    nameRequired: "Ingresá tu nombre.",
    emailRequired: "Ingresá tu email.",
    emailInvalid: "Ese email no parece válido.",
    messageRequired: "Escribí un mensaje.",
  },
  footer: {
    copyright: "© 2026 Martin Hacker",
    markLabel: "Inicio",
  },
  assistant: {
    launcher: "Ask Martin AI",
    title: "Ask Martin AI",
    lead: "Consultá experiencia, proyectos y tecnologías a partir del contenido de este portfolio.",
    placeholder: "Escribí tu pregunta…",
    send: "Enviar",
    close: "Cerrar asistente",
    reset: "Reiniciar",
    empty: "Elegí una pregunta sugerida o escribí la tuya.",
    thinking: "Pensando…",
    error: "No pude responder ahora. Probá de nuevo.",
    sources: "Fuentes",
    contactLink: "Ir a contacto",
    suggestions: [
      "¿Qué experiencia tiene Martin como Full Stack Developer?",
      "¿Con qué tecnologías trabaja?",
      "¿Qué proyectos de inteligencia artificial desarrolló?",
      "¿Tiene experiencia integrando sistemas empresariales?",
      "¿Cómo puedo contactarlo?",
    ],
  },
  projects: {
    "dys-importadora": {
      kicker: "Comercio",
      title: "DyS Importadora",
      summary:
        "Catálogo web con carrito por cliente, descuentos automáticos y sincronización de pedidos con ERP.",
      linkLabel: "Ver sitio",
      role: "Desarrollo full stack del catálogo y la integración de pedidos.",
      context:
        "Sitio de comercio para una importadora, publicado en producción.",
      problem:
        "Hacía falta un catálogo usable con reglas comerciales por cliente, no un carrito genérico.",
      solution:
        "Catálogo web con carrito por cliente, descuentos automáticos y sincronización de pedidos con ERP, construido con React, Node.js, Express y SQL.",
    },
    "chatbot-inmobiliario-rag": {
      kicker: "IA aplicada",
      title: "Chatbot inmobiliario con RAG",
      summary:
        "Asistente conversacional con scraping y RAG utilizando contenido del sitio del cliente como base de conocimiento.",
      privateLabel: "Caso privado",
      role: "Diseño e implementación del asistente y del pipeline de recuperación.",
      context:
        "Producto de consulta sobre el contenido real de un sitio inmobiliario. Sin capturas públicas por acuerdo con el cliente.",
      problem:
        "Las respuestas genéricas no servían: hacía falta contestar con la información publicada del cliente.",
      solution:
        "Asistente conversacional con scraping y RAG sobre el contenido del sitio como base de conocimiento.",
    },
    arcoiris: {
      kicker: "Web",
      title: "Geriátrico ArcoIris",
      summary:
        "Sitio corporativo publicado en WordPress para residencias geriátricas, con foco en claridad de servicios y contacto.",
      linkLabel: "Ver sitio",
      role: "Renovación del sitio corporativo.",
      context:
        "La versión que muestra este portfolio es el sitio WordPress en producción. No se presenta aquí un desarrollo Next.js no publicado.",
      problem:
        "El sitio debía explicar servicios y facilitar el contacto con claridad.",
      solution:
        "Renovación completa del sitio corporativo, publicada en WordPress, HTML y CSS.",
    },
    "buscador-judicial": {
      kicker: "IA aplicada",
      title: "Buscador conversacional judicial",
      summary:
        "Buscador de expedientes por chat con recuperación contextual de resultados para acelerar la consulta legal.",
      privateLabel: "Caso privado",
    },
    "extension-expedientes": {
      kicker: "Automatización",
      title: "Extensión para expedientes",
      summary:
        "Extensión para gestión y descarga selectiva de expedientes con filtros de búsqueda y sistema de favoritos.",
      privateLabel: "Caso privado",
    },
    beresoapi: {
      kicker: "Sistemas internos",
      title: "BeresoApi",
      summary:
        "API REST y aplicación web de gestión interna con autenticación, usuarios y módulos administrativos.",
      privateLabel: "Sistema interno",
      role: "Desarrollo de API REST y aplicación de gestión.",
      context:
        "Sistema interno (Java, Spring Boot, SQL Server). El acceso HTTP en puerto 8083 y el repositorio público no se enlazan aquí: el repo respondía 404 y el endpoint no usa TLS.",
      problem:
        "La operación interna necesitaba autenticación, usuarios y módulos administrativos sobre una API.",
      solution:
        "API REST y app web de gestión interna con autenticación, usuarios y módulos administrativos.",
    },
    beresoft: {
      kicker: "Web",
      title: "BereSoft",
      summary:
        "Sitio web corporativo para una empresa de software a medida, orientado a presencia digital y captación comercial.",
      linkLabel: "Ver sitio",
      role: "Desarrollo del sitio corporativo.",
      context:
        "Sitio público de BereSoft, empresa de software a medida. El repositorio que antes se enlazaba no está disponible de forma pública.",
      problem:
        "Hacía falta una presencia digital clara para captar consulta comercial.",
      solution:
        "Sitio corporativo responsive en HTML, CSS y JavaScript, publicado en beresoft.com.ar.",
    },
    mainshop: {
      kicker: "Comercio",
      title: "MainShop",
      summary:
        "Desarrollo front-end para una plataforma de comercio electrónico, con foco en la experiencia de compra.",
      privateLabel: "Proyecto privado",
    },
    "vivi-seguro": {
      kicker: "Prototipo",
      title: "Vivi Seguro",
      summary:
        "Diseño UX/UI en Figma para una plataforma de seguridad residencial. No es una aplicación en producción.",
      privateLabel: "Prototipo UX/UI",
    },
  },
  jobs: {
    garantizar: {
      company: "Garantizar SGR",
      title: "Full Stack Developer",
      dates: "Junio 2024 — Actualidad",
      body: "Desarrollo y mantenimiento del sistema interno, nuevas funcionalidades con .NET y JavaScript, testing funcional y soporte evolutivo.",
    },
    nextcommerce: {
      company: "NextCommerce",
      title: "Full Stack Developer",
      dates: "Oct 2023 — Jun 2024",
      body: "Desarrollo de soluciones e-commerce para distintos clientes con Next.js, React.js, Node.js y ASP.NET.",
    },
    ey: {
      company: "Ernst & Young",
      title: "Automation / QA Developer",
      dates: "Feb 2022 — Oct 2023",
      body: "Automatización de procesos bancarios y testing con Blue Prism, Selenium, Karate y Java.",
    },
  },
  freelance: {
    beresoft: {
      title: "BereSoft",
      items: [
        "Webs corporativas, e-commerce, APIs y apps internas.",
        "Integración con sistemas internos y catálogo/pedidos.",
        "App para tablets con soporte offline.",
      ],
    },
    legal: {
      title: "Inteligencia Legal",
      items: [
        "Soluciones con IA, scraping y RAG.",
        "Herramientas de búsqueda contextual y recuperación de información.",
        "Casos: chatbot inmobiliario y buscador conversacional judicial.",
      ],
    },
  },
  skills: {
    frontend: {
      title: "Frontend",
      items: "React.js, Next.js, HTML, CSS, JavaScript",
    },
    backend: {
      title: "Backend",
      items: ".NET, ASP.NET, Node.js, Spring Boot, APIs REST",
    },
    databases: {
      title: "Bases de datos",
      items: "SQL, SQL Server",
    },
    ai: {
      title: "IA aplicada",
      items: "Scraping, RAG, buscadores conversacionales, automatización inteligente",
    },
    testing: {
      title: "Testing y automatización",
      items: "Selenium, Karate, Blue Prism, Postman",
    },
  },
  servicesList: {
    "custom-software": {
      title: "Software a medida",
      body: "Sistemas internos y APIs pensados para el proceso de la empresa: autenticación, usuarios y módulos de gestión, no un paquete genérico.",
    },
    "systems-integration": {
      title: "Integración de sistemas",
      body: "Catálogos, carritos y pedidos que hablan con el ERP y con las reglas comerciales de cada cliente.",
    },
    "applied-ai": {
      title: "Inteligencia artificial aplicada",
      body: "Chatbots y buscadores que responden con el contenido real del cliente, vía scraping y RAG, no con texto genérico.",
    },
    "process-automation": {
      title: "Automatización de procesos",
      body: "Testing y automatización de procesos operativos, incluida la gestión y descarga selectiva de expedientes.",
    },
  },
};

export default es;
