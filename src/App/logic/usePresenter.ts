import { useCallback, useEffect, useState } from "react";

import { replaceRoute, routes, useRoute } from "~/libs/router";
import { useStoreValue } from "~/libs/state";

import type { LoginProps } from "../Login/Login";
import type { SessionFeedbackProps } from "../SessionFeedback/SessionFeedback";
import type { ShowExplorerProps } from "../ShowExplorer/ShowExplorer";
import { createSessionStore } from "./stores/sessionStore";
import { clearSession } from "./tasks/clearSession";
import { logIn } from "./tasks/logIn";
import { logOut } from "./tasks/logOut";
import { useSessionRestore } from "./useSessionRestore";

interface AppPresenter {
  onLogin: LoginProps["onLogin"];
  explorer: ShowExplorerProps;
  showLogin: boolean;
  searchHref: string;
  restore: SessionFeedbackProps | null;
}

export const usePresenter = (): AppPresenter => {
  const [store] = useState(createSessionStore);
  const getSession = useCallback(() => store.session, [store]);
  const session = useStoreValue(getSession);
  const { status, retry } = useSessionRestore(store);
  const isLoginRoute = useRoute() === "login";
  const isSignedIn = session !== null;
  const isRestoring = status === "loading";
  const showLogin = !isRestoring && isLoginRoute && !isSignedIn;
  const shouldReturnToSearch = isLoginRoute && isSignedIn;
  const showFeedback = isRestoring || (!isSignedIn && status !== "ready");

  const onLogin = useCallback<LoginProps["onLogin"]>(
    (email, signal) => logIn(store, email, signal),
    [store],
  );
  const onLogout = useCallback<ShowExplorerProps["onLogout"]>(
    (token) => logOut(store, token),
    [store],
  );
  const onSessionExpired = useCallback<ShowExplorerProps["onSessionExpired"]>(
    (token) => clearSession(store, token),
    [store],
  );

  useEffect(() => {
    if (shouldReturnToSearch) {
      replaceRoute("search");
    }
  }, [shouldReturnToSearch]);

  return {
    onLogin,
    explorer: { session, onLogout, onSessionExpired },
    showLogin,
    searchHref: routes.search,
    restore: showFeedback ? { status, onRetry: retry } : null,
  };
};
