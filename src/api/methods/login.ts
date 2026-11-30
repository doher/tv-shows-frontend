import type { Session } from "../types";
import { request } from "./request";

export const login = async (
  email: string,
  signal: AbortSignal,
): Promise<Session | null> => {
  const response = await request<Session>("/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
    signal,
  });

  return response.ok ? response.data : null;
};
