export const createAuthorizationHeaders = (token?: string): HeadersInit =>
  token ? { Authorization: `Bearer ${token}` } : {};
