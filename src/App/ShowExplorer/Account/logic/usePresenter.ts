import { type RefObject, useLayoutEffect, useRef, useState } from "react";

import type { AccountProps } from "../Account";

interface AccountPresenter {
  status: "idle" | "pending" | "error";
  handleLogout: () => void;
  loginLink: RefObject<HTMLAnchorElement | null>;
}

export const usePresenter = (
  onLogout?: NonNullable<AccountProps["account"]>["onLogout"],
): AccountPresenter => {
  const [status, setStatus] = useState<AccountPresenter["status"]>("idle");
  const loginLink = useRef<HTMLAnchorElement>(null);
  const focusLoginAfterLogout = useRef(false);
  const isSignedIn = onLogout !== undefined;

  useLayoutEffect(() => {
    const shouldFocusLogin = !isSignedIn && focusLoginAfterLogout.current;

    if (shouldFocusLogin) {
      focusLoginAfterLogout.current = false;
      loginLink.current?.focus({ preventScroll: true });
    }
  }, [isSignedIn]);

  const handleLogout = async (): Promise<void> => {
    if (!onLogout || status === "pending") {
      return;
    }

    focusLoginAfterLogout.current = true;
    setStatus("pending");

    const success = await onLogout();

    if (success) {
      setStatus("idle");

      return;
    }

    focusLoginAfterLogout.current = false;
    setStatus("error");
  };

  return { status, handleLogout, loginLink };
};
