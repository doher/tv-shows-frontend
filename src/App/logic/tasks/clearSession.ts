import { readSessionToken, writeSessionToken } from "~/libs/storage";
import { clearMatchingSession } from "~/stores/sessionStore";

export const clearSession = (token: string): void => {
  const storedToken = readSessionToken();

  if (storedToken === token) {
    writeSessionToken(null);
  }

  clearMatchingSession(token, storedToken);
};
