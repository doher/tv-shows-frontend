import { requestJson } from "../../core/requestJson";
import { apiBaseUrl } from "../apiBaseUrl";
import { createAuthorizationHeaders } from "../createAuthorizationHeaders";
import { getSessionRequestError } from "./sessionRequestResult";

export const logout = async (token: string): Promise<boolean> => {
  const response = await requestJson<{ ok: true }>(
    `${apiBaseUrl}/auth/logout`,
    {
      method: "POST",
      headers: createAuthorizationHeaders(token),
    },
  );

  return (
    response.ok || getSessionRequestError(response.status) === "sessionExpired"
  );
};
