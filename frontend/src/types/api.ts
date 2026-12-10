export interface HealthResponse {
  status: string;
  app_name: string;
  environment: string;
}

export interface ResumeParseResponse {
  id: number;
  filename: string;
  character_count: number;
  extracted_skills: string[];
  categorized_skills: Record<string, string[]>;
  preview: string;
  created_at: string;
}

export interface ResumeSummary {
  id: number;
  filename: string;
  extracted_skills: string[];
  created_at: string;
}

export interface CareerRoleInfo {
  slug: string;
  title: string;
  category: string;
  summary: string;
  required_skills: string[];
  optional_skills: string[];
}

export interface ProjectRecommendation {
  title: string;
  target_skill: string;
  description: string;
}

export interface SkillGapRequest {
  current_skills: string[];
  target_role: string;
  experience_years?: number;
  ai_consent?: boolean;
}

export interface CareerPathRecommendation {
  id?: number | null;
  target_role: string;
  matched_skills: string[];
  missing_skills: string[];
  readiness_score: number;
  learning_path: string[];
  advisory_source: string;
  ai_guidance: string | null;
  roadmap_steps: string[];
  recommended_projects: ProjectRecommendation[];
  created_at?: string | null;
}

export interface CareerHistoryItem {
  id: number;
  target_role: string;
  current_skills: string[];
  skill_gaps: string[];
  readiness_score: number;
  created_at: string;
}

export interface ApiErrorPayload {
  error?: {
    message: string;
    type?: string;
  };
  detail?: string;
}
