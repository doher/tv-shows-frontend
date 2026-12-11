import { getCurrentUser } from "~/libs/http";
import { readSessionToken } from "~/libs/storage";
import { sessionStore } from "~/stores/sessionStore";

import { clearSession } from "./clearSession";

let request: AbortController | null = null;

export const cancelSessionRestore = (): void => {
  request?.abort();
  request = null;
};

export const restoreSession = async (): Promise<void> => {
  const { status } = sessionStore.state;
  if (status === "signedIn" || status === "guest" || request !== null) {
    return;
  }

  const token = readSessionToken();
  if (token === null) {
    sessionStore.setState({ status: "guest" });

    return;
  }

  if (status === "error") {
    sessionStore.setState({ status: "retrying" });
  }

  const controller = new AbortController();
  request = controller;
  const pendingState = sessionStore.state;
  const result = await getCurrentUser(token, controller.signal);

  if (controller.signal.aborted) {
    return;
  }

  request = null;
  if (sessionStore.state !== pendingState) {
    return;
  }

  if (readSessionToken() !== token) {
    sessionStore.setState({ status: "guest" });

    return;
  }

  if (result.status === "success") {
    sessionStore.setState({ status: "signedIn", session: result.value });

    return;
  }

  if (result.status === "sessionExpired") {
    clearSession(token);

    return;
  }

  sessionStore.setState({ status: "error" });
};
