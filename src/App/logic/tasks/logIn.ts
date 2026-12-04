import { login } from "~/libs/http";

import { writeSessionToken } from "../sessionToken";
import type { SessionStore } from "../stores/sessionStore";

export const logIn = async (
  store: SessionStore,
  email: string,
  signal: AbortSignal,
): Promise<boolean> => {
  const session = await login(email, signal);

  if (!session || signal.aborted) {
    return false;
  }

  writeSessionToken(session.token);
  store.setSession(session);

  return true;
};
