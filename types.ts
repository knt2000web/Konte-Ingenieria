
export interface Service {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  images?: string[];
  features: string[];
  icon: string;
  route?: string;
  detailedFeatures?: { title: string; desc: string }[];
}

export interface SpecialtyFaqItem {
  question: string;
  answer: string;
}

export interface SpecialtyHighlightItem {
  title: string;
  desc: string;
}

export interface SpecialtyPageConfig {
  slug: string;
  route: string;
  badge: string;
  h1: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  heroImage: string;
  heroAlt: string;
  heroSummary: string;
  introBadge: string;
  introTitle: string;
  introParagraphs: string[];
  kpis: { value: string; label: string }[];
  normsOrStack: string[];
  capabilities: SpecialtyHighlightItem[];
  deliverables: string[];
  processSteps: SpecialtyHighlightItem[];
  relatedProjectIds?: string[];
  faqs: SpecialtyFaqItem[];
  waMessage: string;
  ctaTitle: string;
  ctaSubtitle: string;
  galleryImages?: string[];
  videoUrl?: string;
  videoPoster?: string;
  videoTitle?: string;
  videoDescription?: string;
}

export interface Project {
  id: string;
  title: string;
  location: string;
  type: string;
  year: string;
  image: string;
  images?: string[];
  video?: string;
  status: 'Completed' | 'In Progress' | 'Planning';
  description?: string;
  area?: string;
  slug?: string;
  fullDescription?: string;
  seoKeywords?: string;
  seoH1?: string; 
}

export interface ClientData {
  name: string;
  company: string;
  projects: {
    name: string;
    progress: number;
    budgetConsumed: number;
    nextMilestone: string;
  }[];
}

export enum Page {
  HOME = 'HOME',
  ABOUT = 'ABOUT',
  SERVICES = 'SERVICES',
  SERVICE_ANI = 'SERVICE_ANI',
  SERVICE_PH = 'SERVICE_PH',
  SERVICE_DIESEL = 'SERVICE_DIESEL',
  PROJECTS = 'PROJECTS',
  CONTACT = 'CONTACT',
  DASHBOARD = 'DASHBOARD'
}
