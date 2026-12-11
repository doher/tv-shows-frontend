import type { Session } from "~/libs/http";

import { sessionStore } from "../sessionStore";

export const getSession = (): Session | null => {
  const state = sessionStore.state;

  return state.status === "signedIn" ? state.session : null;
};
