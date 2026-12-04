import type { ApiResponse } from "./response";

export const requestJson = async <T>(
  url: string,
  options: RequestInit,
): Promise<ApiResponse<T>> => {
  try {
    const response = await fetch(url, options);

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
