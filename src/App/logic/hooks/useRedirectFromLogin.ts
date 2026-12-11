import { useEffect } from "react";

import { type Route, replaceRoute } from "~/libs/router";
import type { SessionStatus } from "~/stores/sessionStore";

export const useRedirectFromLogin = (
  route: Route,
  status: SessionStatus,
): void => {
  const shouldRedirect = route === "login" && status === "signedIn";

  useEffect(() => {
    if (shouldRedirect) {
      replaceRoute("search");
    }
  }, [shouldRedirect]);
};
