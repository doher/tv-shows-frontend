import { getCurrentUser } from "~/libs/http";
import { readSessionToken } from "~/libs/storage";
import {
  getSessionSnapshot,
  getSessionStatus,
  setSession,
  setSessionRestoreStatus,
} from "~/stores/sessionStore";

import { clearSession } from "./clearSession";

export const restoreSession = async (signal: AbortSignal): Promise<void> => {
  const status = getSessionStatus();

  if (status === "signedIn" || status === "guest") {
    return;
  }

  const token = readSessionToken();

  if (token === null) {
    setSession(null);

    return;
  }

  if (status === "error") {
    setSessionRestoreStatus("retrying");
  }

  const pendingState = getSessionSnapshot();
  const result = await getCurrentUser(token, signal);

  if (signal.aborted || getSessionSnapshot() !== pendingState) {
    return;
  }

  if (readSessionToken() !== token) {
    setSession(null);

    return;
  }

  if (result.status === "success") {
    setSession(result.value);

    return;
  }

  if (result.status === "sessionExpired") {
    clearSession(token);

    return;
  }

  setSessionRestoreStatus("error");
};
