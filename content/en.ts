import type { LocaleCopy } from "./types";

const en: LocaleCopy = {
  meta: {
    title: "Martin Hacker | Full Stack Developer",
    description:
      "Portfolio of Martin Hacker, Full Stack Developer. Enterprise systems, digital products, integrations, automation and applied AI.",
    ogTitle: "Martin Hacker — Full Stack Developer",
    siteName: "Martin Hacker",
  },
  nav: {
    skip: "Skip to content",
    work: "Work",
    experience: "Experience",
    services: "Services",
    about: "About",
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    themeLight: "Switch to light mode",
    themeDark: "Switch to dark mode",
    localeLabel: "Language",
    catalog: "All work",
  },
  hero: {
    eyebrow: "Full Stack Developer",
    name: "Martin Hacker.",
    headline: "Enterprise software, digital products and integrations.",
    lead: "I design and build internal systems, APIs, automation, and applied AI when the problem calls for it.",
    ctaWork: "View selected work",
    ctaContact: "Contact",
    github: "GitHub",
    linkedin: "LinkedIn",
    cv: "Download résumé",
  },
  trajectory: {
    title: "Path",
  },
  work: {
    eyebrow: "Work",
    title: "Selected work",
    moreTitle: "More work",
    moreLead: "More software, integrations and automation work.",
    privateCase: "Private case",
    privateProject: "Private project",
    prototype: "Prototype",
    viewSite: "View site",
    viewDemo: "View demo",
    viewGithub: "Code",
    viewCase: "Read case",
    live: "Live",
    httpNote: "HTTP (no TLS)",
    catalogTitle: "Work",
    catalogLead:
      "Explore my projects in software development, integrations, automation and applied AI.",
    back: "Work",
    related: "Related work",
    contactCta: "Start a conversation",
    role: "Role",
    context: "Context",
    problem: "Problem",
    solution: "Solution",
    openImage: "Enlarge image",
    closeImage: "Close",
    imageOverview: "Overview",
    imageDesktop: "Desktop",
    imageMobile: "Mobile",
    filtersLabel: "Filter projects",
    filterEmpty: "No projects in this category yet.",
    filters: {
      all: "All",
      web: "Web development",
      enterprise: "Enterprise software",
      ai: "Artificial intelligence",
      integrations: "Integrations",
      automation: "Automation",
      ux: "UX/UI",
    },
  },
  experience: {
    title: "Experience",
    freelanceTitle: "Independent work",
    freelanceSubtitle: "BereSoft and Inteligencia Legal",
    employment: "Employment",
    independent: "Independent",
  },
  services: {
    eyebrow: "Services",
    title: "How I can help",
    intro:
      "Drawn from shipped work: custom software, integrations, automation, and AI over the client’s real data.",
    cta: "Get in touch",
  },
  stack: {
    title: "Tools and technologies",
  },
  about: {
    title: "About",
    p1: "I am a Full Stack Developer. I work on enterprise software, web apps, backend and APIs, with additional experience in automation and applied AI.",
    p2: "I start from the business problem, then choose the technical path: integrating systems, reducing operational friction and shipping maintainable products.",
    education: "Education",
    languages: "Languages",
    languagesValue: "Spanish (native), English (advanced), Hebrew (basic)",
    uade: "UADE",
    uadeDetail: "Computer Engineering (2022 — present)",
    ort: "ORT Technical School",
    ortDetail: "IT diploma (2017 — 2021)",
    approach: "Approach",
    soft: "Communication, organization, adaptability, problem solving and teamwork.",
  },
  contact: {
    title: "Shall we build something together?",
    lead: "If you have a product or a process you want to automate or make smarter, send a message.",
    name: "Name",
    email: "Email",
    message: "Message",
    send: "Send",
    sending: "Sending…",
    success: "Message sent. I will get back to you shortly.",
    error: "Could not send. Try again or email me directly.",
    location: "Buenos Aires, Argentina",
    nameRequired: "Please enter your name.",
    emailRequired: "Please enter your email.",
    emailInvalid: "That email does not look valid.",
    messageRequired: "Please write a message.",
  },
  footer: {
    copyright: "© 2026 Martin Hacker",
    markLabel: "Home",
  },
  assistant: {
    launcher: "Ask Martin AI",
    title: "Ask Martin AI",
    lead: "Ask about experience, projects and technologies grounded in this portfolio.",
    placeholder: "Type your question…",
    send: "Send",
    close: "Close assistant",
    reset: "Reset",
    empty: "Pick a suggested question or write your own.",
    thinking: "Thinking…",
    error: "Could not answer right now. Please try again.",
    sources: "Sources",
    contactLink: "Go to contact",
    suggestions: [
      "What experience does Martin have as a Full Stack Developer?",
      "Which technologies does he work with?",
      "Which AI projects has he built?",
      "Does he have experience integrating enterprise systems?",
      "How can I contact him?",
    ],
  },
  projects: {
    "dys-importadora": {
      kicker: "Commerce",
      title: "DyS Importadora",
      summary:
        "Web catalog with per-customer carts, automatic discounts and order sync with an ERP.",
      linkLabel: "View site",
      role: "Full-stack development of the catalog and order integration.",
      context: "A live commerce site for an import company.",
      problem:
        "The catalog had to follow per-customer commercial rules, not a generic cart.",
      solution:
        "A web catalog with per-customer carts, automatic discounts and ERP order sync, built with React, Node.js, Express and SQL.",
    },
    "chatbot-inmobiliario-rag": {
      kicker: "Applied AI",
      title: "Real-estate chatbot with RAG",
      summary:
        "Conversational assistant with scraping and RAG, using the client’s site content as the knowledge base.",
      privateLabel: "Private case",
      role: "Design and implementation of the assistant and retrieval pipeline.",
      context:
        "A Q&A product over a real-estate site’s own content. No public screenshots, by agreement with the client.",
      problem:
        "Generic answers were useless: replies had to use the client’s published information.",
      solution:
        "A conversational assistant with scraping and RAG over the site content as the knowledge base.",
    },
    arcoiris: {
      kicker: "Web",
      title: "Geriátrico ArcoIris",
      summary:
        "Live WordPress corporate site for nursing homes, focused on clear services and contact.",
      linkLabel: "View site",
      role: "Corporate site refresh.",
      context:
        "This portfolio shows the WordPress site in production. An unpublished Next.js build is not presented here.",
      problem: "Services and contact needed to be easy to understand.",
      solution:
        "A full refresh of the corporate site, shipped with WordPress, HTML and CSS.",
    },
    "buscador-judicial": {
      kicker: "Applied AI",
      title: "Conversational legal search",
      summary:
        "Chat-based case-file search with contextual retrieval to speed up legal lookup.",
      privateLabel: "Private case",
    },
    "extension-expedientes": {
      kicker: "Automation",
      title: "Case-file extension",
      summary:
        "Extension for managing and selectively downloading case files, with search filters and favorites.",
      privateLabel: "Private case",
    },
    beresoapi: {
      kicker: "Internal systems",
      title: "BeresoApi",
      summary:
        "REST API and internal management app with authentication, users and admin modules.",
      privateLabel: "Internal system",
      role: "REST API and management app development.",
      context:
        "Internal system (Java, Spring Boot, SQL Server). The HTTP port-8083 login and the public repo are not linked here: the repo returned 404 and the endpoint has no TLS.",
      problem:
        "Internal operations needed authentication, users and admin modules on an API.",
      solution:
        "A REST API and web management app with authentication, users and admin modules.",
    },
    beresoft: {
      kicker: "Web",
      title: "BereSoft",
      summary:
        "Corporate website for a custom-software company, aimed at digital presence and inbound leads.",
      linkLabel: "View site",
      role: "Corporate site development.",
      context:
        "Public site for BereSoft, a custom-software company. The previously linked repository is not publicly available.",
      problem: "The company needed a clear digital presence to capture inquiries.",
      solution:
        "A responsive corporate site in HTML, CSS and JavaScript, live at beresoft.com.ar.",
    },
    mainshop: {
      kicker: "Commerce",
      title: "MainShop",
      summary:
        "Front-end development for an e-commerce platform, focused on the buying experience.",
      privateLabel: "Private project",
    },
    "vivi-seguro": {
      kicker: "Prototype",
      title: "Vivi Seguro",
      summary:
        "UX/UI design in Figma for a residential security platform. This is not a production application.",
      privateLabel: "UX/UI prototype",
    },
  },
  jobs: {
    garantizar: {
      company: "Garantizar SGR",
      title: "Full Stack Developer",
      dates: "June 2024 — Present",
      body: "Development and maintenance of the internal system, new features with .NET and JavaScript, functional testing and evolutionary support.",
    },
    nextcommerce: {
      company: "NextCommerce",
      title: "Full Stack Developer",
      dates: "Oct 2023 — Jun 2024",
      body: "E-commerce solutions for different clients with Next.js, React.js, Node.js and ASP.NET.",
    },
    ey: {
      company: "Ernst & Young",
      title: "Automation / QA Developer",
      dates: "Feb 2022 — Oct 2023",
      body: "Banking process automation and testing with Blue Prism, Selenium, Karate and Java.",
    },
  },
  freelance: {
    beresoft: {
      title: "BereSoft",
      items: [
        "Corporate sites, e-commerce, APIs and internal apps.",
        "Integration with internal systems and catalog/orders.",
        "Tablet app with offline support.",
      ],
    },
    legal: {
      title: "Inteligencia Legal",
      items: [
        "Solutions with AI, scraping and RAG.",
        "Contextual search and information-retrieval tools.",
        "Cases: real-estate chatbot and conversational legal search.",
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
      items: ".NET, ASP.NET, Node.js, Spring Boot, REST APIs",
    },
    databases: {
      title: "Databases",
      items: "SQL, SQL Server",
    },
    ai: {
      title: "Applied AI",
      items: "Scraping, RAG, conversational search, intelligent automation",
    },
    testing: {
      title: "Testing and automation",
      items: "Selenium, Karate, Blue Prism, Postman",
    },
  },
  servicesList: {
    "custom-software": {
      title: "Custom software",
      body: "Internal systems and APIs shaped around the company’s process: authentication, users and management modules, not a generic package.",
    },
    "systems-integration": {
      title: "Systems integration",
      body: "Catalogs, carts and orders that talk to the ERP and to each customer’s commercial rules.",
    },
    "applied-ai": {
      title: "Applied AI",
      body: "Chatbots and search tools that answer with the client’s real content, via scraping and RAG, not generic text.",
    },
    "process-automation": {
      title: "Process automation",
      body: "Testing and automation of operational processes, including selective case-file management and download.",
    },
  },
};

export default en;
