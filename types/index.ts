// User and Authentication types
export interface User {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  createdAt: Date;
  updatedAt: Date;
  subscription: SubscriptionType;
  aiCredits: number;
  lastLoginAt: Date;
}

export type SubscriptionType = "free" | "pro" | "business";

// Resume types
export interface Resume {
  id: string;
  userId: string;
  title: string;
  content: ResumeContent;
  template: string;
  createdAt: Date;
  updatedAt: Date;
  isPublic: boolean;
  views: number;
}

export interface ResumeContent {
  personalInfo: PersonalInfo;
  summary?: string;
  experience: Experience[];
  education: Education[];
  skills: string[];
  projects?: Project[];
  certifications?: Certification[];
  languages?: Language[];
  customSections?: CustomSection[];
}

export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  website?: string;
  linkedin?: string;
  github?: string;
  profileImage?: string;
  signature?: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  currentlyWorking: boolean;
  description: string;
  achievements: string[];
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  description?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  link?: string;
  startDate: string;
  endDate: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expirationDate?: string;
  credentialId?: string;
  credentialUrl?: string;
}

export interface Language {
  id: string;
  language: string;
  proficiency: "beginner" | "intermediate" | "advanced" | "fluent";
}

export interface CustomSection {
  id: string;
  title: string;
  content: string;
}

// Cover Letter types
export interface CoverLetter {
  id: string;
  userId: string;
  resumeId?: string;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

// Template types
export interface Template {
  id: string;
  name: string;
  category: TemplateCategory;
  preview: string;
  thumbnail: string;
  isPublic: boolean;
  isPremium: boolean;
  colors: ThemeColors;
  fonts: {
    heading: string;
    body: string;
  };
}

export type TemplateCategory =
  | "ats"
  | "modern"
  | "minimal"
  | "executive"
  | "creative"
  | "pakistani"
  | "indian"
  | "freelancer"
  | "teacher"
  | "designer"
  | "engineer"
  | "student"
  | "callcenter";

export interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
}

// Export types
export type ExportFormat = "pdf" | "docx" | "txt" | "json" | "html";

export interface ExportOptions {
  format: ExportFormat;
  includeDesign: boolean;
  template: string;
}

// AI Generation types
export interface AIGenerationRequest {
  userId: string;
  type: AIGenerationType;
  input: string;
  additionalContext?: string;
  resumeId?: string;
}

export type AIGenerationType =
  | "resume-summary"
  | "cover-letter"
  | "skills"
  | "experience-rewrite"
  | "ats-optimization"
  | "linkedin-bio"
  | "interview-questions"
  | "job-match";

export interface AIGeneration {
  id: string;
  userId: string;
  type: AIGenerationType;
  request: string;
  response: string;
  creditsUsed: number;
  createdAt: Date;
}

// Blog types
export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  description: string;
  content: string;
  author: string;
  category: BlogCategory;
  tags: string[];
  thumbnail: string;
  readingTime: number;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
  views: number;
  likes: number;
}

export type BlogCategory =
  | "resume-tips"
  | "pakistan-jobs"
  | "india-jobs"
  | "freelancing"
  | "fiverr"
  | "interview-tips"
  | "career-growth"
  | "linkedin"
  | "ats-tips";

// Analytics types
export interface Analytics {
  userId?: string;
  eventType: string;
  eventData: Record<string, any>;
  createdAt: Date;
  userAgent?: string;
  ipAddress?: string;
}

// Subscription and Pricing
export interface Plan {
  id: string;
  name: SubscriptionType;
  monthlyPrice: number;
  yearlyPrice: number;
  features: PlanFeature[];
  aiCredits: number;
  isPopular: boolean;
}

export interface PlanFeature {
  name: string;
  included: boolean;
  limit?: number;
}

// Chat types
export interface ChatMessage {
  id: string;
  userId: string;
  role: "user" | "assistant";
  content: string;
  createdAt: Date;
}

export interface ChatSession {
  id: string;
  userId: string;
  title: string;
  messages: ChatMessage[];
  createdAt: Date;
  updatedAt: Date;
}

// API Response types
export interface APIResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
