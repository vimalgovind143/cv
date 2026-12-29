import type { ComponentType, SVGProps } from 'react';

export interface WorkExperience {
  company: string;
  link?: string;
  badges: string[];
  title: string;
  logo?: { src: string };
  start: string;
  end: string;
  description: string;
  achievements: string[];
  techStack?: string[];
}

export interface Project {
  title: string;
  domain: string;
  /** Short wording for the homepage row. */
  brief: { title: string; result: string; summary: string };
  role: string;
  impact: string;
  confidential?: boolean;
  techStack: string[];
  description: string;
  image?: string;
  logo?: { src: string };
  link?: {
    label: string;
    href: string;
  };
}

/** One period in the homepage career section. */
export interface CareerStep {
  period: string;
  heading: string;
  text: string;
  points: { label: string; figure?: string }[];
  /** The responsibility this period adds to the running list. */
  adds: string;
  yearsIn: number;
}

export interface Education {
  school: string;
  degree: string;
  start: string;
  end: string;
  description?: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}

export interface Contact {
  email: string;
  tel?: string;
  social: SocialLink[];
}

export interface ResumeData {
  name: string;
  initials: string;
  location: string;
  locationLink: string;
  about: string;
  summary: string;
  avatarUrl: string;
  personalWebsiteUrl?: string;
  contact: Contact;
  education: Education[];
  work: WorkExperience[];
  skills: string[];
  projects: Project[];
  career: CareerStep[];
}
