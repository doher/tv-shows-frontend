import { requestJson } from "../../core/requestJson";
import { apiBaseUrl } from "../apiBaseUrl";
import type { Session } from "../types";

export const login = async (
  email: string,
  signal: AbortSignal,
): Promise<Session | null> => {
  const response = await requestJson<Session>(`${apiBaseUrl}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
    signal,
  });

  return response.ok ? response.data : null;
};
