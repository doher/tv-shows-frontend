import {
  type RefObject,
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { routes } from "~/libs/router";
import { useStoreValue } from "~/libs/state";
import { getSession } from "~/stores/sessionStore";

import type { ClearSession } from "../../types";
import { logOut } from "./tasks/logOut";

interface AccountPresenter {
  email: string | undefined;
  loginHref: string;
  status: "idle" | "pending" | "error";
  handleLogout: () => void;
  loginLink: RefObject<HTMLAnchorElement | null>;
}

export const usePresenter = (clearSession: ClearSession): AccountPresenter => {
  const session = useStoreValue(getSession);
  const token = session?.token;
  const [status, setStatus] = useState<AccountPresenter["status"]>("idle");
  const loginLink = useRef<HTMLAnchorElement>(null);
  const focusLoginAfterLogout = useRef(false);
  const isSignedIn = token !== undefined;

  useLayoutEffect(() => {
    const shouldFocusLogin = !isSignedIn && focusLoginAfterLogout.current;

    if (shouldFocusLogin) {
      focusLoginAfterLogout.current = false;
      loginLink.current?.focus({ preventScroll: true });
    }
  }, [isSignedIn]);

  const handleLogout = useCallback(async (): Promise<void> => {
    if (token === undefined || status === "pending") {
      return;
    }

    focusLoginAfterLogout.current = true;
    setStatus("pending");

    const success = await logOut(token, clearSession);

    if (success) {
      setStatus("idle");

      return;
    }

    focusLoginAfterLogout.current = false;
    setStatus("error");
  }, [token, status, clearSession]);

  return {
    email: session?.email,
    status,
    handleLogout,
    loginLink,
    loginHref: routes.login,
  };
};
