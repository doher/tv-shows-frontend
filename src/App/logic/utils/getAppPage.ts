import type { Route } from "~/libs/router";
import type { SessionStatus } from "~/stores/sessionStore";

export type AppPage = Route | "restoring";

export const getAppPage = (route: Route, status: SessionStatus): AppPage => {
  if (status === "loading") {
    return "restoring";
  }

  if (status === "signedIn") {
    return "search";
  }

  return route;
};
