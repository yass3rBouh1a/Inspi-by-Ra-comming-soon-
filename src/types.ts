export type ProposalId = 'editorial' | 'art-object' | 'quiet-luxury';

export interface ProposalInfo {
  id: ProposalId;
  name: string;
  tagline: string;
  description: string;
  badge: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  location: string;
  type: string;
  year: string;
  image: string;
  secondaryImage?: string;
  description: string;
  materials: string[];
  surface: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  deliverables: string[];
}

export interface QuoteFormData {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  budget: string;
  message: string;
}
