import { API_ENDPOINTS } from "@/config/constants";
import { apiRequest } from "@/services/apiClient";
import type {
  CareerHistoryItem,
  CareerPathRecommendation,
  CareerRoleInfo,
  HealthResponse,
  ResumeParseResponse,
  ResumeSummary,
  SkillGapRequest,
} from "@/types/api";

export const careerService = {
  getHealth: () => apiRequest<HealthResponse>(API_ENDPOINTS.health),

  parseResume: (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    return apiRequest<ResumeParseResponse>(API_ENDPOINTS.parseResume, {
      method: "POST",
      body: formData,
    });
  },

  listResumes: () => apiRequest<ResumeSummary[]>(API_ENDPOINTS.resumes),

  getResume: (id: number) =>
    apiRequest<ResumeParseResponse>(`${API_ENDPOINTS.resumes}/${id}`),

  listCareerRoles: () => apiRequest<CareerRoleInfo[]>(API_ENDPOINTS.careerRoles),

  analyzeCareerPath: (payload: SkillGapRequest) =>
    apiRequest<CareerPathRecommendation>(API_ENDPOINTS.analyzeCareer, {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  listCareerHistory: () =>
    apiRequest<CareerHistoryItem[]>(API_ENDPOINTS.careerHistory),
};
