export type ProjectCategory =
  | 'Red Teaming' | 'Offensive Security' | 'Web Security' | 'Blue Teaming' | 'Malware Analysis' | 'USB Security' 
  | 'Wireless Security'| 'Hardware Hacking' | 'VAPT' | 'Web Application Security' | 'SOC' | 'Threat Detection'
  | 'Endpoint Security' | 'Digital Forensics' | 'Email Security' | 'Python Development' | 'OSINT' | 'Security Tools'
  | 'Security Automation' | 'Network Security' | 'IoT Security' | 'Research' | 'Cyber Security';

export interface Project {
  slug: string;
  title: string;
  categories: ProjectCategory[];
  featured?: boolean;
  status: string;
  summary: string;
  /** Technologies. Leave empty when not verified; focus tags are shown instead. */
  stack: string[];
  tags: string[];
  date?: string;
  image?: string;
  repo?: string;
  demo?: string;
  /** Case-study sections. Only sections that have content are rendered. */
  overview?: string;
  problem?: string;
  objective?: string;
  scope?: string[];
  architecture?: string[];
  implementation?: string;
  features?: string[];
  environment?: string;
  results?: string[];
  implications?: string;
  defensive?: string[];
  future?: string[];
  gallery?: string[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  type: string;
  duration?: string;
  location?: string;
  logo?: string;
  summary: string;
  responsibilities?: string[];
  tech?: string[];
  contributions?: string[];
  achievements?: string[];
  certificate?: string;
  featured?: boolean;
}

export type CertCategory =
  | 'Red Teaming' | 'Offensive Security' | 'Defensive Security' | 'Cloud Security' | 'Web Security'
  | 'AI Security' | 'Enterprise Security' | 'Other Certifications';

export interface Certification {
  id: string;
  short: string;
  title: string;
  issuer?: string;
  category: CertCategory;
  issued?: string;
  credentialId?: string;
  verifyUrl?: string;
  image?: string;
  skills: string[];
}

export interface Skill { name: string; use: string }
export interface SkillCategory { id: string; title: string; blurb: string; skills: Skill[] }

export interface Education {
  id: string;
  school: string;
  degree: string;
  period: string;
  location?: string;
  status?: string;
  grade?: string;
  gradeNote?: string;
  summary: string;
  coursework?: string[];
  achievements?: string[];
  finalYearProject?: string;
  logo?: string;
}
