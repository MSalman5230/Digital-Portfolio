// Shape of cv.json. The components read cv.json directly (imported as "@cv"), so this file documents it.
// Content is copied by hand from the private My-Experience repository: profile.md and projects/*.md.

export interface CV {
  analyticsCode: string;
  basics: Basics;
  focusAreas: Array<FocusArea>;
  work: Array<Work>;
  professionalProjects: Array<ProfessionalProject>;
  projects: Array<Project>;
  moreProjects: Array<MoreProject>;
  skills: Array<SkillGroup>;
  education: Array<Education>;
  certificates: Array<Certificate>;
}

type Track = "ai" | "data" | "fullstack";

type DateStr = `${string}-${string}-${string}`;

interface Basics {
  name: string;
  label: string;
  image: string;
  email: string;
  url: string;
  /** Short text for search results and link previews. */
  description: string;
  /** Longer text shown in the About section. */
  summary: string;
  /** One of the colour themes in globals.css. */
  theme: string;
  profiles: Array<Profile>;
}

interface Profile {
  network: string;
  icon: string;
  url: string;
}

/** A pillar in "What I do". `id` is the track its link filters the projects by. */
interface FocusArea {
  id: Track;
  title: string;
  icon: string;
  summary: string;
  proof: Array<string>;
}

interface Tool {
  name: string;
  icon?: string;
}

interface Work {
  name: string;
  position: string;
  location: string;
  startDate: DateStr;
  endDate: DateStr | null;
  /** The employer context line from profile.md. */
  context?: string;
  highlights: Array<string>;
  tech: Array<Tool>;
}

interface Metric {
  value: string;
  label: string;
}

interface ProfessionalProject {
  name: string;
  /** One sentence for the project card, about 90 characters. The full case study opens in a dialog. */
  summary: string;
  company: string;
  /** From `my_role` in the project file. */
  role: string;
  /** From the project file's front matter, primary track first. Filters use the first one. */
  tracks: Array<Track>;
  /** Featured projects are listed first and have technical details in their case study. */
  featured: boolean;
  metric?: Metric;
  problem: string;
  built: Array<string>;
  outcome: string;
  /** Most telling tools first: the card shows the first four. */
  stack: Array<string>;
  /** Featured projects only: 3 to 5 points from the project file's Details section. */
  details?: Array<string>;
}

interface Project {
  name: string;
  /** Short label above the card title, such as "Desktop app". */
  category: string;
  /** One sentence for the project card, about 90 characters. */
  summary: string;
  metric?: Metric;
  /** Most telling tools first: the card shows the first four. */
  stack: Array<string>;
  isActive: boolean;
  description: string;
  highlights: Array<string>;
  url: string;
  github?: string;
}

/** One line in the "More on GitHub" list. Leave `url` empty when there is no public repository. */
interface MoreProject {
  name: string;
  summary: string;
  url: string;
}

interface SkillGroup {
  name: string;
  items: Array<Tool>;
}

interface Education {
  institution: string;
  location: string;
  area: string;
  result: string;
  note?: string;
  startDate: DateStr;
  endDate: DateStr;
}

interface Certificate {
  name: string;
  issuer: string;
}
