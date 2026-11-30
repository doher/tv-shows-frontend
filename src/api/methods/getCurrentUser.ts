import type { ApiResponse, Session } from "../types";
import { request } from "./request";

export const getCurrentUser = (
  token: string,
  signal: AbortSignal,
): Promise<ApiResponse<Pick<Session, "email">>> =>
  request("/auth/me", { signal }, token);
