const origin: string = import.meta.env.VITE_API_BASE_URL ?? "";
const baseUrl = `${origin.replace(/\/+$/, "")}/api`;

type ApiResponse<T> = { ok: true; data: T } | { ok: false; status?: number };

export const request = async <T>(
  path: string,
  options: RequestInit,
): Promise<ApiResponse<T>> => {
  try {
    const response = await fetch(baseUrl + path, options);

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
