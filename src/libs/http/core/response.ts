export const HTTP_UNAUTHORIZED = 401;

export type ApiResponse<T> =
  | { ok: true; data: T }
  | { ok: false; status?: number };
