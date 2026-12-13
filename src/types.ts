export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
  year: string;
  role: string;
  tools: string[];
  technologies?: string[];
  client: string;
  liveUrl: string;
  githubUrl: string;
  figmaUrl: string;
  highlights: string[];
  features: string[];
  metrics: { label: string; value: string }[];
  overview: string;
  caseStudy: {
    overview: string;
    problem: string;
    goal: string;
    userFlow: string;
    wireframes: string;
    designSystem: string;
    finalUI: string;
    prototype: string;
    development: string;
    challenges: string;
    whatILearned: string;
  };
  mockupScreens?: {
    name: string;
    description: string;
    tag: string;
  }[];
}

export interface SkillCategory {
  name: string;
  tagline: string;
  skills: {
    name: string;
    category?: string;
    description?: string;
  }[];
}

export interface NavItem {
  label: string;
  href: string;
}
