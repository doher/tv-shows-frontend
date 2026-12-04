import { requestJson } from "../../core/requestJson";
import { apiBaseUrl } from "../apiBaseUrl";
import { createAuthorizationHeaders } from "../createAuthorizationHeaders";
import type { Session } from "../types";
import {
  getSessionRequestError,
  type SessionRequestResult,
} from "./sessionRequestResult";

export const getCurrentUser = async (
  token: string,
  signal: AbortSignal,
): Promise<SessionRequestResult<Session>> => {
  const response = await requestJson<Pick<Session, "email">>(
    `${apiBaseUrl}/auth/me`,
    {
      headers: createAuthorizationHeaders(token),
      signal,
    },
  );

  return response.ok
    ? { status: "success", value: { token, email: response.data.email } }
    : { status: getSessionRequestError(response.status) };
};
