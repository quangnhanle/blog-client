import api from "./api";
import type {
  SignupRequest,
  LoginRequest,
  RefreshTokenRequest,
  AuthTokenResponse,
} from "@/types/auth";

export const authService = {
  signup: (data: SignupRequest) => api.post<void>("/auth/signup", data),

  login: (data: LoginRequest) =>
    api.post<AuthTokenResponse>("/auth/login", data),

  refreshToken: (data: RefreshTokenRequest) =>
    api.post<AuthTokenResponse>("/auth/refresh-token", data),
};
