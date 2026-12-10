export const APP_NAME = "AI Career Navigator";

export const MAX_UPLOAD_SIZE_MB = 10;
export const SUPPORTED_RESUME_EXTENSIONS = [".pdf", ".docx", ".txt"] as const;

export const STORAGE_KEYS = {
  theme: "theme",
  authToken: "acn_auth_token",
  aiConsent: "acn_ai_consent",
  completedSkills: "acn_completed_skills",
} as const;

export const API_ENDPOINTS = {
  health: "/health",
  login: "/auth/login",
  register: "/auth/register",
  me: "/auth/me",
  resumes: "/resumes",
  parseResume: "/resumes/parse",
  careerRoles: "/career/roles",
  analyzeCareer: "/career/analyze",
  careerHistory: "/career/history",
} as const;

export const ROUTES = {
  home: "/",
  login: "/login",
  register: "/register",
  dashboard: "/dashboard",
  upload: "/upload",
  analysis: "/analysis",
  careers: "/careers",
  skillGap: "/skill-gap",
  roadmap: "/roadmap",
  projects: "/projects",
  resources: "/resources",
  progress: "/progress",
  profile: "/profile",
  settings: "/settings",
  help: "/help",
} as const;
