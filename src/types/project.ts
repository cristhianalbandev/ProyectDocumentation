export type ProjectCategory = 'personal' | 'professional';

export type ProjectStatus = 'active' | 'production' | 'archived';

export type ConfidentialityLevel = 'public' | 'sanitized';

export interface ArchitectureDecision {
  title: string;
  context: string;
  decision: string;
  outcome: string;
}

export interface ProjectDoc {
  id: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  status: ProjectStatus;
  confidentiality: ConfidentialityLevel;
  period: string;
  role: string;
  domain: string;
  summary: string;
  problem: string;
  solution: string;
  stack: string[];
  highlights: string[];
  decisions: ArchitectureDecision[];
  repositoryUrl?: string;
}
