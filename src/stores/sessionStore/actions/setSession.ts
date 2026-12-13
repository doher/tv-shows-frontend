import type { Session } from "~/libs/http";
import { createStoreAction } from "~/libs/state";

import { sessionStore } from "../sessionStore";

export const setSession = createStoreAction((session: Session | null): void => {
  if (session === null) {
    sessionStore.setState({ status: "guest" });

    return;
  }

  sessionStore.setState({ status: "signedIn", session });
});
