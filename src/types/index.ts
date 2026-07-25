export interface SkillItem {
  name: string;
  level?: 'Advanced' | 'Intermediate' | 'Proficient';
  iconName?: string;
  badgeColor?: string;
}

export interface SkillCategory {
  title: string;
  description: string;
  categoryKey: 'languages' | 'frontend' | 'backend' | 'aiml' | 'database' | 'tools' | 'cs';
  skills: SkillItem[];
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
  category: 'AI & ML' | 'Full Stack' | 'Data Science';
  imageUrl: string;
  period?: string;
  isAddCard?: boolean;
}

export interface ResearchExperience {
  id: string;
  title: string;
  supervisor: string;
  period: string;
  role: string;
  githubUrl?: string;
  highlights: string[];
  techStack: string[];
  description: string;
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: 'Leadership' | 'Research' | 'Internship';
  description: string[];
  skills: string[];
}

export interface Achievement {
  id: string;
  title: string;
  metric: string;
  description: string;
  badge: string;
  iconName: string;
}

export interface Leadership {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string[];
  highlight: string;
}
