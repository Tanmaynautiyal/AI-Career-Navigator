import { API_ENDPOINTS } from "@/config/constants";
import { apiRequest } from "@/services/apiClient";

export interface UserProfile {
  id: number;
  email: string;
  full_name: string;
  current_role: string | null;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
  user: UserProfile;
}

export const authService = {
  register: (payload: { email: string; full_name: string; password: string }) =>
    apiRequest<TokenResponse>(API_ENDPOINTS.register, {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  login: (payload: { email: string; password: string }) =>
    apiRequest<TokenResponse>(API_ENDPOINTS.login, {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  getMe: () => apiRequest<UserProfile>(API_ENDPOINTS.me),

  updateMe: (payload: { full_name?: string; current_role?: string }) =>
    apiRequest<UserProfile>(API_ENDPOINTS.me, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
};
