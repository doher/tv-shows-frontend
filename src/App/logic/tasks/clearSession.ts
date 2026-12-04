import { createStoreAction } from "~/libs/state";
import { readSessionToken, writeSessionToken } from "~/libs/storage";

import type { SessionStore } from "../stores/sessionStore";

export const clearSession = createStoreAction(
  (store: SessionStore, token: string): void => {
    if (readSessionToken() === token) {
      writeSessionToken(null);
    }

    if (store.session?.token === token) {
      store.setSession(null);
    }
  },
);
