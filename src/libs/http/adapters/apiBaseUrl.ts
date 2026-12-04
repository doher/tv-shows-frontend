const apiOrigin: string = import.meta.env.VITE_API_BASE_URL ?? "";
export const apiBaseUrl = `${apiOrigin.replace(/\/+$/, "")}/api`;
