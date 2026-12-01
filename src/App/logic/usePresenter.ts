import { useEffect } from "react";

import { replaceRoute, routes, useRoute } from "~/route";

import type { LoginProps } from "../Login/Login";
import type { SessionFeedbackProps } from "../SessionFeedback/SessionFeedback";
import type { ShowExplorerProps } from "../ShowExplorer/ShowExplorer";
import { getExplorerSession } from "./getExplorerSession";
import { sessionStore } from "./stores/sessionStore";
import { logIn } from "./tasks/logIn";
import { useSessionRestore } from "./useSessionRestore";

interface AppPresenter {
  restore: SessionFeedbackProps;
  login: LoginProps | null;
  explorer: ShowExplorerProps;
}

export const usePresenter = (): AppPresenter => {
  const { status: restoreStatus, retry: retryRestore } = useSessionRestore();
  const isLoginRoute = useRoute() === "login";
  const session = sessionStore.session;
  const showLogin = restoreStatus !== "loading" && isLoginRoute && !session;
  const shouldReturnToSearch = isLoginRoute && session !== null;

  useEffect(() => {
    if (shouldReturnToSearch) {
      replaceRoute("search");
    }
  }, [shouldReturnToSearch]);

  const restore = { status: restoreStatus, onRetry: retryRestore };
  const login = showLogin
    ? { searchHref: routes.search, onLogin: logIn }
    : null;
  const explorerSession = session && getExplorerSession(session);
  const explorer = { loginHref: routes.login, session: explorerSession };

  return { restore, login, explorer };
};
