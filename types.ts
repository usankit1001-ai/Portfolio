export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  tech: string[];
}

export interface Stat {
  label: string;
  value: string;
  icon: any;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'Automation' | 'Manual' | 'Tools' | 'Languages';
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  image: string;
  link: string;
}