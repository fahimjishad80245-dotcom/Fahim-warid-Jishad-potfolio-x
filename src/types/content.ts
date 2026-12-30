export type SkillTier = 'practical' | 'basic' | 'working';

export type ProjectCategory =
  | 'All'
  | 'Meta & E-commerce'
  | 'Social & Video'
  | 'Search Ads'
  | 'SEO & Analytics'
  | 'Automation';

export type ProjectPlateVariant =
  | 'optera'
  | 'education'
  | 'googleAds'
  | 'seoGrowth'
  | 'automation';

export interface NavItem {
  label: string;
  href: string;
}

export interface SkillEntry {
  name: string;
  tier: SkillTier;
  note?: string;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  disclaimer?: string;
  skills: SkillEntry[];
  icon: 'target' | 'barChart' | 'wrench' | 'film' | 'users';
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  employmentType: string;
  location: string;
  summary: string;
  responsibilities: string[];
  hasPlaceholders?: boolean;
  placeholderNote?: string;
}

export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  institution: string;
  status: string;
  location: string;
  notes: string;
  hasPlaceholders?: boolean;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  platform: string;
  status: string;
  dateLabel: string;
  verificationLabel: string;
  description: string;
  isPlaceholder?: boolean;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  levelTag: string;
  isBasic?: boolean;
  tagline: string;
  description: string;
  deliverables: string[];
  icon:
    | 'layers'
    | 'megaphone'
    | 'compass'
    | 'globe'
    | 'pen'
    | 'clapperboard'
    | 'target'
    | 'workflow';
}

export interface CaseStudyBlock {
  heading: string;
  items: { label: string; detail: string }[];
}

export interface CaseStudyTable {
  heading: string;
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface ProjectItem {
  id: string;
  index: string;
  code: string;
  title: string;
  clientOrSubject: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  classification:
    | 'Concept Project'
    | 'Self-Initiated Project'
    | 'Strategy Demonstration'
    | 'Practice Project';
  plateVariant: ProjectPlateVariant;
  plateLabel: string;
  plateMeta: string;
  summary: string;
  // 10-part consistent professional documentation template
  overview: string;
  businessProblem: string;
  objectives: string[];
  targetAudience: string[];
  researchAndStrategy: string[];
  strategyDeepDive: CaseStudyBlock[];
  structuredTable?: CaseStudyTable;
  workflowSteps?: string[];
  tools: string[];
  executionProcess: string[];
  expectedOutcomes: string[];
  keyLearning: string[];
  disclaimer: string;
}

export interface JourneyMilestone {
  index: string;
  stage: string;
  title: string;
  summary: string;
  focus: string[];
}

export interface ContactChannel {
  id: 'email' | 'phone' | 'whatsapp' | 'linkedin';
  label: string;
  value: string;
  href: string;
  actionLabel?: string;
  helper: string;
  isPlaceholder: boolean;
}

export interface SiteConfig {
  brand: {
    fullName: string;
    monogram: string;
    title: string;
    positioningLine: string;
    locationPlaceholder: string;
    availabilityLabel: string;
    portraitSrc: string;
    portraitAlt: string;
    cvUrl: string;
    cvDownloadName: string;
    linkedInUrl: string;
    siteUrlPlaceholder: string;
  };
  nav: NavItem[];
  hero: {
    eyebrow: string;
    headlineFirst: string;
    headlineLast: string;
    intro: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    cvCta: { label: string };
    metaNote: string;
  };
  about: {
    eyebrow: string;
    statement: string;
    statementHighlight: string;
    paragraphs: string[];
    goalTitle: string;
    goalBody: string;
    principles: { numeral: string; title: string; detail: string }[];
  };
  skills: {
    eyebrow: string;
    heading: string;
    intro: string;
    honestyNote: string;
    categories: SkillCategory[];
  };
  experience: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: ExperienceItem[];
  };
  education: {
    eyebrow: string;
    heading: string;
    items: EducationItem[];
  };
  certifications: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: CertificationItem[];
  };
  portfolio: {
    eyebrow: string;
    heading: string;
    intro: string;
    disclosureNote: string;
    categories: ProjectCategory[];
    items: ProjectItem[];
  };
  services: {
    eyebrow: string;
    heading: string;
    intro: string;
    scopeNote: string;
    items: ServiceItem[];
  };
  journey: {
    eyebrow: string;
    heading: string;
    intro: string;
    milestones: JourneyMilestone[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    intro: string;
    formEndpoint: string;
    channels: ContactChannel[];
    serviceOptions: string[];
  };
  footer: {
    copyrightHolder: string;
    tagline: string;
    note: string;
  };
}
