import { logout } from "~/libs/http";
import type { ClearSession } from "~/ShowExplorer/types";

export const logOut = async (
  token: string,
  clearSession: ClearSession,
): Promise<boolean> => {
  const success = await logout(token);

  if (success) {
    clearSession(token);
  }

  return success;
};
