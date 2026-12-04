import { action } from "mobx";

import { readSessionToken, writeSessionToken } from "~/libs/storage";

import type { SessionStore } from "../stores/sessionStore";

export const clearSession = action(
  (store: SessionStore, token: string): void => {
    if (readSessionToken() === token) {
      writeSessionToken(null);
    }

    if (store.session?.token === token) {
      store.setSession(null);
    }
  },
);
