import {
  type RefObject,
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { routes } from "~/libs/router";

import type { AccountProps } from "../Account";

interface AccountPresenter {
  loginHref: string;
  status: "idle" | "pending" | "error";
  handleLogout: () => void;
  loginLink: RefObject<HTMLAnchorElement | null>;
}

export const usePresenter = (
  token: string | undefined,
  onLogout: AccountProps["onLogout"],
): AccountPresenter => {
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

    const success = await onLogout(token);

    if (success) {
      setStatus("idle");

      return;
    }

    focusLoginAfterLogout.current = false;
    setStatus("error");
  }, [onLogout, token, status]);

  return {
    status,
    handleLogout,
    loginLink,
    loginHref: routes.login,
  };
};
