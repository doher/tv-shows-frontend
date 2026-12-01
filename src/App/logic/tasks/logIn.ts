import { apiService } from "~/api";

import { writeSessionToken } from "../sessionToken";
import { sessionStore } from "../stores/sessionStore";

export const logIn = async (
  email: string,
  signal: AbortSignal,
): Promise<boolean> => {
  const session = await apiService.login(email, signal);

  if (!session || signal.aborted) {
    return false;
  }

  writeSessionToken(session.token);
  sessionStore.setSession(session);

  return true;
};
