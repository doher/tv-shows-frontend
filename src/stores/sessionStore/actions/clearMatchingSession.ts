import { createStoreAction } from "~/libs/state";
import { getSessionToken } from "~/stores/sessionStore";

import { setSession } from "./setSession";

export const clearMatchingSession = createStoreAction(
  (token: string, storedToken: string | null): void => {
    const currentToken = getSessionToken() ?? storedToken;

    if (currentToken === token) {
      setSession(null);
    }
  },
);
