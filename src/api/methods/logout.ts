import { HTTP_UNAUTHORIZED } from "../types";
import { request } from "./request";

export const logout = async (token: string): Promise<boolean> => {
  const response = await request<{ ok: true }>(
    "/auth/logout",
    { method: "POST" },
    token,
  );

  return response.ok || response.status === HTTP_UNAUTHORIZED;
};
