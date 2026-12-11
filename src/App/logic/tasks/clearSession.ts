import { createStoreAction } from "~/libs/state";
import { readSessionToken, writeSessionToken } from "~/libs/storage";
import { getSession, sessionStore } from "~/stores/sessionStore";

export const clearSession = createStoreAction((token: string): void => {
  const session = getSession();
  const isStoredToken = readSessionToken() === token;

  if (isStoredToken) {
    writeSessionToken(null);
  }

  const isCurrentSession = session ? session.token === token : isStoredToken;

  if (isCurrentSession) {
    sessionStore.setState({ status: "guest" });
  }
});
