import { action } from "mobx";

import { readSessionToken, writeSessionToken } from "../sessionToken";
import { sessionStore } from "../stores/sessionStore";

export const clearSession = action((token: string): void => {
  if (readSessionToken() === token) {
    writeSessionToken(null);
  }

  if (sessionStore.session?.token === token) {
    sessionStore.setSession(null);
  }
});
