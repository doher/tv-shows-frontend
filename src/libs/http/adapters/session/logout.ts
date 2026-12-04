import { requestJson } from "../../core/requestJson";
import { HTTP_UNAUTHORIZED } from "../../core/response";
import { apiBaseUrl } from "../apiBaseUrl";
import { createAuthorizationHeaders } from "../createAuthorizationHeaders";

export const logout = async (token: string): Promise<boolean> => {
  const response = await requestJson<{ ok: true }>(
    `${apiBaseUrl}/auth/logout`,
    {
      method: "POST",
      headers: createAuthorizationHeaders(token),
    },
  );

  return response.ok || response.status === HTTP_UNAUTHORIZED;
};
