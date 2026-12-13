import { createStoreAction } from "~/libs/state";

import { sessionStore } from "../sessionStore";

export const setSessionRestoreStatus = createStoreAction(
  (status: "retrying" | "error"): void => {
    sessionStore.setState({ status });
  },
);
