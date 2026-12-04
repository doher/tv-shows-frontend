import { getCurrentUser, HTTP_UNAUTHORIZED } from "~/libs/http";

import { readSessionToken } from "../sessionToken";
import type { SessionStore } from "../stores/sessionStore";
import { clearSession } from "./clearSession";

export const restoreSession = async (
  store: SessionStore,
  signal: AbortSignal,
): Promise<boolean> => {
  const token = readSessionToken();

  if (token === null) {
    return true;
  }

  const response = await getCurrentUser(token, signal);
  const isCurrentRequest = !signal.aborted && readSessionToken() === token;

  if (!isCurrentRequest) {
    return true;
  }

  if (response.ok) {
    store.setSession({ token, email: response.data.email });

    return true;
  }

  if (response.status !== HTTP_UNAUTHORIZED) {
    return false;
  }

  clearSession(store, token);

  return true;
};
