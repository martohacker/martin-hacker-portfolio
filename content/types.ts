import type { ProjectShared } from "./shared";

export type ArchitectureStep = {
  label: string;
  detail: string;
};

export type ProjectCopy = {
  kicker: string;
  title: string;
  summary: string;
  privateLabel?: string;
  linkLabel?: string;
  role?: string;
  context?: string;
  problem?: string;
  objective?: string;
  solution?: string;
  architecture?: string;
  architectureSteps?: ArchitectureStep[];
  features?: string[];
  technicalDecisions?: string[];
  challenges?: string;
  deliverableStatus?: string;
  attributionNote?: string;
};

export type LocaleCopy = {
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    siteName: string;
    catalogTitle: string;
    catalogDescription: string;
  };
  nav: {
    skip: string;
    work: string;
    experience: string;
    services: string;
    about: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    themeLight: string;
    themeDark: string;
    localeLabel: string;
    catalog: string;
  };
  hero: {
    eyebrow: string;
    name: string;
    headline: string;
    lead: string;
    ctaWork: string;
    ctaContact: string;
    github: string;
    linkedin: string;
    cv: string;
  };
  trajectory: {
    title: string;
  };
  work: {
    eyebrow: string;
    title: string;
    moreTitle: string;
    moreLead: string;
    privateCase: string;
    privateProject: string;
    prototype: string;
    viewSite: string;
    viewDemo: string;
    viewGithub: string;
    viewCase: string;
    live: string;
    httpNote: string;
    catalogTitle: string;
    catalogLead: string;
    back: string;
    related: string;
    previousCase: string;
    nextCase: string;
    contactCta: string;
    role: string;
    context: string;
    problem: string;
    objective: string;
    solution: string;
    architecture: string;
    features: string;
    technicalDecisions: string;
    challenges: string;
    deliverableStatus: string;
    videoHeading: string;
    videoPlay: string;
    openImage: string;
    closeImage: string;
    imageOverview: string;
    imageDesktop: string;
    imageMobile: string;
    filtersLabel: string;
    filterEmpty: string;
    filters: {
      all: string;
      web: string;
      enterprise: string;
      ai: string;
      integrations: string;
      automation: string;
      ux: string;
    };
  };
  experience: {
    title: string;
    freelanceTitle: string;
    freelanceSubtitle: string;
    employment: string;
    independent: string;
    certificationsTitle: string;
    recommendationsTitle: string;
  };
  services: {
    eyebrow: string;
    title: string;
    intro: string;
    cta: string;
  };
  stack: { title: string };
  about: {
    title: string;
    p1: string;
    p2: string;
    education: string;
    languages: string;
    languagesValue: string;
    uade: string;
    uadeDetail: string;
    ort: string;
    ortDetail: string;
    approach: string;
    soft: string;
  };
  contact: {
    title: string;
    lead: string;
    name: string;
    email: string;
    message: string;
    send: string;
    sending: string;
    success: string;
    error: string;
    networkError: string;
    location: string;
    nameRequired: string;
    emailRequired: string;
    emailInvalid: string;
    messageRequired: string;
  };
  footer: {
    copyright: string;
    markLabel: string;
  };
  assistant?: {
    launcher: string;
    title: string;
    lead: string;
    placeholder: string;
    send: string;
    close: string;
    reset: string;
    empty: string;
    thinking: string;
    error: string;
    sources: string;
    contactLink: string;
    suggestions: string[];
  };
  projects: Record<ProjectShared["slug"], ProjectCopy>;
  jobs: Record<
    string,
    {
      company: string;
      title: string;
      dates: string;
      body: string;
      stack?: string[];
    }
  >;
  freelance: {
    beresoft: { title: string; items: string[] };
    legal: { title: string; items: string[] };
  };
  skills: Record<string, { title: string; items: string }>;
  servicesList: Record<string, { title: string; body: string }>;
};
