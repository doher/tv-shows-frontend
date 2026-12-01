import { apiService } from "~/api";

import { clearSession } from "./clearSession";

export const logOut = async (token: string): Promise<boolean> => {
  const success = await apiService.logout(token);

  if (success) {
    clearSession(token);
  }

  return success;
};
