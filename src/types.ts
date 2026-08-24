export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  category: 'featured' | 'frontend' | 'ai-assisted' | 'building';
  categoryLabel: string;
  description: string;
  techStack: string[];
  features?: string[];
  liveUrl?: string;
  githubFrontend?: string;
  githubBackend?: string;
  github?: string;
  isBuilding?: boolean;
  status?: string;
  vision?: string;
  badge?: string;
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location?: string;
  description: string;
  technologies: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  score: string;
  field: string;
}

export interface AchievementItem {
  title: string;
  conference: string;
  indexInfo: string;
  paperTitle: string;
  year: string;
  abstract?: string;
  methodology?: string[];
  contributions?: string[];
  keywords?: string[];
  venueDetails?: string;
}
