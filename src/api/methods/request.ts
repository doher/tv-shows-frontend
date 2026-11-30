import type { ApiResponse } from "../types";

const origin: string = import.meta.env.VITE_API_BASE_URL ?? "";
const baseUrl = `${origin.replace(/\/+$/, "")}/api`;

export const request = async <T>(
  path: string,
  options: RequestInit,
  token?: string,
): Promise<ApiResponse<T>> => {
  try {
    const headers = new Headers(options.headers);
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    const response = await fetch(baseUrl + path, { ...options, headers });
    if (!response.ok) {
      return { ok: false, status: response.status };
    }

    const data: T | null = await response.json();

    if (data === null) {
      return { ok: false, status: response.status };
    }

    return { ok: true, data };
  } catch {
    return { ok: false };
  }
};
