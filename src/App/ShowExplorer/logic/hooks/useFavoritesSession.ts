import { useState } from "react";

import type { ClearSession } from "../../types";
import { FavoritesSession } from "../utils/favoritesSession";

export const useFavoritesSession = (
  token: string | undefined,
  clearSession: ClearSession,
): FavoritesSession | null => {
  const [session, setSession] = useState<FavoritesSession | null>(null);

  if (session?.token === token) {
    return session;
  }

  if (token === undefined) {
    setSession(null);

    return null;
  }

  const nextSession = new FavoritesSession(token, clearSession);
  setSession(nextSession);

  return nextSession;
};
