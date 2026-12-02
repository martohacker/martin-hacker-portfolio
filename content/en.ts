import type { LocaleCopy } from "./types";

const en: LocaleCopy = {
  meta: {
    title: "Martin Hacker | Full Stack Developer",
    description:
      "Portfolio of Martin Hacker, Full Stack Developer: enterprise software, web applications, backend APIs, systems integration, automation and applied AI.",
    ogTitle: "Martin Hacker — Full Stack Developer",
    siteName: "Martin Hacker",
    catalogTitle: "Work | Martin Hacker",
    catalogDescription:
      "Full project catalog across web development, enterprise software, integrations, automation and applied AI.",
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
    lead: "I design and build internal systems, APIs, process automation, and applied AI solutions when the problem calls for it.",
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
    previousCase: "Previous case",
    nextCase: "Next case",
    contactCta: "Start a conversation",
    role: "Role",
    context: "Context",
    problem: "Problem",
    objective: "Objective",
    solution: "Implemented solution",
    architecture: "Architecture",
    features: "Confirmed capabilities",
    technicalDecisions: "Technical decisions",
    challenges: "Implementation challenges",
    deliverableStatus: "Project status",
    videoHeading: "Walkthrough",
    videoPlay: "Play demo",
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
    certificationsTitle: "Certifications",
    recommendationsTitle: "Recommendations",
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
    lead: "If you are hiring a full stack developer or need help with an integration, automation or web product, send a message.",
    name: "Name",
    email: "Email",
    message: "Message",
    send: "Send",
    sending: "Sending…",
    success: "Message sent. I will get back to you shortly.",
    error: "Could not submit the form. Try again or email me directly.",
    networkError: "Network error while sending. Check your connection or email me directly.",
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
      role: "Full-stack development of the web catalog and order integration layer.",
      context:
        "B2B commerce platform in production for a wholesale importer, published at dys-importadora.com.",
      problem:
        "A generic off-the-shelf cart could not enforce customer-specific commercial terms or hand orders cleanly into internal operations.",
      objective:
        "Deliver a catalog and ordering experience tailored to wholesale purchasing, applying per-customer discounts and syncing orders with the ERP.",
      solution:
        "Web application built with React on the frontend and a Node.js + Express API backed by SQL to manage catalog browsing, account-level pricing rules and ERP order synchronization.",
      architecture:
        "Clear separation between the React catalog storefront, commercial-rules API and SQL persistence synced with the ERP.",
      architectureSteps: [
        { label: "React Catalog", detail: "Product browsing and customer-scoped cart." },
        { label: "Node / Express API", detail: "Commercial rules and automatic discounts." },
        { label: "SQL & ERP Sync", detail: "Order persistence and operational sync." },
      ],
      features: [
        "Product catalog browsing.",
        "Customer-scoped shopping cart.",
        "Automatic discount calculation based on commercial rules.",
        "Order synchronization with the ERP.",
      ],
      technicalDecisions: [
        "Implement custom commercial rules and order handling instead of forcing a generic cart.",
        "Keep a public storefront catalog while account-specific operations require customer login.",
      ],
      challenges:
        "Aligning account-level discount rules with the order format expected by the ERP.",
      deliverableStatus:
        "Live in production (dys-importadora.com).",
      attributionNote:
        "Public screenshots capture the guest catalog storefront; account-level ordering requires customer login.",
    },
    "chatbot-inmobiliario-rag": {
      kicker: "Applied AI",
      title: "Real-estate chatbot with RAG",
      summary:
        "Conversational assistant with scraping and RAG, using the client’s site content as the knowledge base.",
      privateLabel: "Private case",
      role: "Design and implementation of the conversational assistant and retrieval pipeline.",
      context:
        "Built under Inteligencia Legal for a real-estate client. Kept private by agreement with the client.",
      problem:
        "Generic responses fail because they do not reflect the client’s published inventory and site content.",
      objective:
        "Enable conversational Q&A grounded strictly in the client’s published website content.",
      solution:
        "Site-scraping pipeline feeding a structured knowledge base, paired with contextual retrieval (RAG) ahead of each answer.",
      architecture:
        "Site scraping ingestion, knowledge base structuring and query-time contextual retrieval.",
      architectureSteps: [
        { label: "Site Scraping", detail: "Extracts published content from the client’s site." },
        { label: "Knowledge Base", detail: "Structured content available for retrieval." },
        { label: "RAG Retrieval", detail: "Selects relevant context per user question." },
        { label: "Grounded Answer", detail: "Replies constrained to client site content." },
      ],
      features: [
        "Content extraction from the client’s website via scraping.",
        "Contextual retrieval (RAG) ahead of answer generation.",
        "Conversational UI focused on questions over published content.",
      ],
      technicalDecisions: [
        "Source the knowledge base directly from the client’s published website via scraping.",
        "Constrain answers to retrieved chunks instead of generic model text.",
      ],
      challenges:
        "Structuring varied web markup into clean chunks that match open-ended user queries.",
      deliverableStatus:
        "Private case by client agreement (no public URL or screenshots).",
    },
    arcoiris: {
      kicker: "Web",
      title: "Geriátrico ArcoIris",
      summary:
        "Live WordPress corporate site for nursing homes, focused on clear services and contact.",
      linkLabel: "View site",
      role: "Full corporate website refresh in production.",
      context:
        "Institutional site for nursing home residences (geriatricoarcoiris.com.ar). Shows the live WordPress build.",
      problem:
        "The site needed to present institutional services clearly and make direct contact simple for families.",
      objective:
        "Organize the digital presence around clear services and straightforward contact.",
      solution:
        "Full refresh on WordPress with custom HTML and CSS structuring institutional services and contact channels.",
      features: [
        "Clear presentation of nursing-home services.",
        "Layout focused on direct family inquiries.",
        "Published on WordPress with custom HTML and CSS.",
      ],
      technicalDecisions: [
        "Deliver on WordPress to support straightforward content updates rather than showcasing an unpublished custom app.",
      ],
      deliverableStatus:
        "Live in production (geriatricoarcoiris.com.ar).",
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
      role: "REST API and internal management web app development.",
      context:
        "Internal business system associated with BereSoft. The unencrypted HTTP port-8083 URL and 404 repo are omitted intentionally for security hygiene.",
      problem:
        "Internal operations needed authentication, user management and admin modules behind a single API.",
      objective:
        "Provide a structured REST API and web administration panel backed by SQL Server.",
      solution:
        "Java and Spring Boot backend connected to SQL Server, exposing REST endpoints for user authentication, user management and internal admin modules.",
      architecture:
        "Web admin client communicating over REST endpoints with the backend service layer and SQL Server.",
      architectureSteps: [
        { label: "Web Client", detail: "Admin interface and user login." },
        { label: "REST API", detail: "Auth, user management and admin endpoints." },
        { label: "SQL Server", detail: "Centralized relational persistence." },
      ],
      features: [
        "User authentication and access control.",
        "Internal administration modules.",
        "REST API separation between backend and client.",
      ],
      technicalDecisions: [
        "Decouple internal management workflows behind a dedicated REST API on SQL Server.",
        "Avoid linking unencrypted HTTP endpoints and keep historical credentials out of the working tree.",
      ],
      deliverableStatus:
        "Private internal system (no public demo linked).",
    },
    beresoft: {
      kicker: "Web",
      title: "BereSoft",
      summary:
        "Corporate website for a custom-software company, aimed at digital presence and inbound leads.",
      linkLabel: "View site",
      role: "Front-end design and development of the corporate site.",
      context:
        "Corporate website for BereSoft (beresoft.com.ar), presenting custom software built around client processes.",
      problem:
        "The company needed a clear digital showcase explaining custom software delivery and capturing business leads.",
      objective:
        "Build a lightweight responsive corporate site highlighting services, company philosophy and direct inquiry channels.",
      solution:
        "Responsive HTML, CSS and JavaScript site structured around Home, Services, About and Contact, focused on business lead capture.",
      features: [
        "Service-oriented layout for custom software and inbound business leads.",
        "Clear institutional sections (Home, Services, About and Contact).",
        "Responsive presentation across desktop and mobile.",
      ],
      technicalDecisions: [
        "Ship with clean HTML, CSS and JavaScript without heavy runtime overhead.",
      ],
      deliverableStatus:
        "Live in production (beresoft.com.ar).",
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
      body: "Development and evolutionary maintenance of the internal system: new features with .NET and JavaScript, functional testing and ongoing support for core operations.",
      stack: [".NET", "JavaScript", "Functional testing"],
    },
    nextcommerce: {
      company: "NextCommerce",
      title: "Full Stack Developer",
      dates: "Oct 2023 — Jun 2024",
      body: "E-commerce development for multiple clients combining Next.js and React.js frontends with Node.js and ASP.NET backend services.",
      stack: ["Next.js", "React.js", "Node.js", "ASP.NET"],
    },
    ey: {
      company: "Ernst & Young",
      title: "Automation / QA Developer",
      dates: "Feb 2022 — Oct 2023",
      body: "Banking process automation and quality assurance with automated testing in Blue Prism, Selenium, Karate and Java.",
      stack: ["Java", "Blue Prism", "Selenium", "Karate"],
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
