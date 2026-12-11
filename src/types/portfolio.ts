export type Language = "id" | "en";
export type Theme = "light" | "dark";

export interface LocalizedText {
  id: string;
  en: string;
}

export interface LocalizedList {
  id: string[];
  en: string[];
}

export type ProjectCategoryId =
  | "all"
  | "web-development"
  | "backend-engineering"
  | "data-analysis"
  | "product-innovation"
  | "research-documentation";

export interface ProjectScreenshot {
  src: string;
  caption: LocalizedText;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: LocalizedText;
  category: Exclude<ProjectCategoryId, "all">;
  categoryLabel: LocalizedText;
  projectType: LocalizedText;
  context?: LocalizedText;
  technologies: string[];
  concept: LocalizedText;
  technicalHighlight?: LocalizedText;
  role?: LocalizedText;
  rolePlaceholder: LocalizedText;
  ownershipNote: LocalizedText;
  repoUrl?: string;
  demoUrl?: string;
  githubRepoName?: string;
  repoPlaceholder: LocalizedText;
  demoPlaceholder: LocalizedText;
  screenshotPlaceholder: string;
  screenshots?: ProjectScreenshot[];
  features?: LocalizedList;
  architectureNotes?: LocalizedText;
  endpointsOrModules?: string[];
  featured?: boolean;
}

export interface MajorExperience {
  id: string;
  organization: string;
  position: LocalizedText;
  period: LocalizedText;
  statusNote?: LocalizedText;
  description: LocalizedText;
  details: LocalizedList;
  logoPlaceholder: string;
  imagePlaceholder: string;
  imagePath?: string;
  imagePaths?: { src: string; caption: LocalizedText }[];
  isEditablePlaceholder?: boolean;
}

export interface SecondaryExperience {
  id: string;
  organization: string;
  position: LocalizedText;
  period: LocalizedText;
  note: LocalizedText;
  media?: DocumentationSlide[];
}

export interface EntrepreneurshipVenture {
  id: string;
  title: LocalizedText;
  organization: string;
  period: LocalizedText;
  role: LocalizedText;
  summary: LocalizedText;
  highlights: LocalizedList;
  slides: DocumentationSlide[];
}

export interface SkillCategory {
  id: string;
  number: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  accentLabel: LocalizedText;
  skills: LocalizedList;
}

export interface AchievementItem {
  id: string;
  number: string;
  title: LocalizedText;
  issuer: string;
  dateOrYear: LocalizedText;
  detail: LocalizedText;
  certificatePlaceholder: string;
  imagePath?: string;
  isConfirmedYear: boolean;
}

export type CertificateCategoryId =
  | "all"
  | "competition"
  | "organization"
  | "leadership"
  | "training"
  | "seminar";

export interface CertificateItem {
  id: string;
  number: string;
  title: LocalizedText;
  category: Exclude<CertificateCategoryId, "all">;
  categoryLabel: LocalizedText;
  issuer: string;
  role: LocalizedText;
  date: LocalizedText;
  credentialNumber?: string;
  summary: LocalizedText;
  imagePath: string;
  pdfPath?: string;
}

export type DocumentationCategoryId =
  | "all"
  | "leadership"
  | "entrepreneurship"
  | "campus"
  | "team";

export interface DocumentationSlide {
  type: "image" | "video";
  src: string;
  caption: LocalizedText;
}

export interface DocumentationCollection {
  id: string;
  number: string;
  category: Exclude<DocumentationCategoryId, "all">;
  categoryLabel: LocalizedText;
  title: LocalizedText;
  organization: string;
  period: LocalizedText;
  summary: LocalizedText;
  coverImage: string;
  slides: DocumentationSlide[];
}
