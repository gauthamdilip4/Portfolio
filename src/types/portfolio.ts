export interface NavItem {
  id: string;
  label: string;
}

export interface ProfileTemplate {
  fullName: string;
  roleTitle: string;
  heroSummary: string;
  aboutHeadline: string;
  aboutParagraphs: string[];
  focusAreas: string[];
  locationTemplate: string;
  availabilityTemplate: string;
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  highlights: string[];
  isTemplate?: boolean;
}

export interface TimelineEntry {
  id: string;
  role: string;
  organization: string;
  category: 'Experience' | 'Leadership' | 'Research' | 'Milestone';
  period: string;
  summary: string;
  deliverables: string[];
  isTemplate?: boolean;
}

export interface ProjectCaseStudy {
  id: string;
  indexLabel: string;
  title: string;
  category: string;
  timeframe: string;
  tagline: string;
  summary: string;
  featuredSpan?: 'wide' | 'standard';
  techStack: string[];
  caseStudy: {
    overview: string;
    problemStatement: string;
    architecture: string[];
    engineeringDecisions: string[];
    outcomeAndLearnings: string;
  };
  links: {
    githubUrl: string;
    liveUrl?: string;
  };
  isTemplate?: boolean;
}

export type SkillDomainId = 'languages' | 'frontend' | 'backend' | 'tooling';

export interface SkillDomain {
  id: SkillDomainId;
  label: string;
  description: string;
  items: {
    name: string;
    context: string;
    isTemplate?: boolean;
  }[];
}

export interface AchievementEntry {
  id: string;
  kind: 'Hackathon' | 'Certificate' | 'Achievement';
  title: string;
  issuer: string;
  date: string;
  description: string;
  credentialUrl?: string;
  isTemplate?: boolean;
}

export interface ContactChannel {
  id: 'email' | 'github' | 'linkedin' | 'resume';
  label: string;
  value: string;
  href: string;
  actionType: 'copy-and-mailto' | 'external';
  isTemplate?: boolean;
}

export interface PortfolioConfig {
  navItems: NavItem[];
  profile: ProfileTemplate;
  education: EducationEntry[];
  timeline: TimelineEntry[];
  projects: ProjectCaseStudy[];
  skillDomains: SkillDomain[];
  achievements: AchievementEntry[];
  contact: {
    headline: string;
    lead: string;
    channels: ContactChannel[];
  };
}
