import { requestJson } from "../../core/requestJson";
import type { ApiResponse } from "../../core/response";
import { apiBaseUrl } from "../apiBaseUrl";
import { createAuthorizationHeaders } from "../createAuthorizationHeaders";
import type { Session } from "../types";

export const getCurrentUser = (
  token: string,
  signal: AbortSignal,
): Promise<ApiResponse<Pick<Session, "email">>> =>
  requestJson(`${apiBaseUrl}/auth/me`, {
    headers: createAuthorizationHeaders(token),
    signal,
  });
