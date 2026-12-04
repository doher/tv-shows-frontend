import { getCurrentUser } from "~/libs/http";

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

  const result = await getCurrentUser(token, signal);
  const isCurrentRequest = !signal.aborted && readSessionToken() === token;

  if (!isCurrentRequest) {
    return true;
  }

  if (result.status === "success") {
    store.setSession(result.value);

    return true;
  }

  if (result.status === "error") {
    return false;
  }

  clearSession(store, token);

  return true;
};
