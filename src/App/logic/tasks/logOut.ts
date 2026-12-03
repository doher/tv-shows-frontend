import { apiService } from "~/api";

import type { SessionStore } from "../stores/sessionStore";
import { clearSession } from "./clearSession";

export const logOut = async (
  store: SessionStore,
  token: string,
): Promise<boolean> => {
  const success = await apiService.logout(token);

  if (success) {
    clearSession(store, token);
  }

  return success;
};
