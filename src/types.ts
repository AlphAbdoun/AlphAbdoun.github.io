export interface ExternalLink {
  label: string;
  href: string;
}

export type ProjectVisual =
  | "pipeline"
  | "chat"
  | "calendar"
  | "board"
  | "evaluation"
  | "retrieval"
  | "agents";

export type ProjectStatus = "In production" | "In development" | "Personal" | "Academic";

export interface Metric {
  value: string;
  label: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  year: string;
  role: string;
  domain: string;
  status: ProjectStatus;
  stack: string[];
  visual: ProjectVisual;
  problem: string;
  approach: string[];
  outcome: string[];
  metrics: Metric[];
  links: ExternalLink[];
  /** Facts still awaiting confirmation; rendered as a discreet note. */
  pending?: string;
}

export interface ArchiveItem {
  title: string;
  year: string;
  domain: string;
  stack: string[];
  summary: string;
}

export interface Experience {
  period: string;
  organization: string;
  role: string;
  location: string;
  kind: "Work" | "Industrial project" | "Internship" | "Teaching";
  points: string[];
  pending?: string;
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export interface Award {
  rank: string;
  title: string;
  host: string;
  year: string;
  detail: string;
}

export interface Profile {
  firstName: string;
  lastName: string;
  fullName: string;
  role: string;
  headline: string;
  intro: string;
  statement: string;
  location: string;
  timeZone: string;
  email: string;
  cvHref: string;
  availability: string;
  socials: ExternalLink[];
}

export interface Stat {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export interface ConsoleExample {
  question: string;
  mdx: string;
}
