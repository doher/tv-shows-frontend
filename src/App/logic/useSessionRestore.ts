import { useCallback, useEffect, useRef, useState } from "react";

import { readSessionToken } from "~/libs/storage";

import type { SessionFeedbackProps } from "../SessionFeedback/SessionFeedback";
import type { SessionStore } from "./stores/sessionStore";
import { restoreSession } from "./tasks/restoreSession";

interface SessionRestore {
  status: SessionFeedbackProps["status"] | "ready";
  retry: () => void;
}

export const useSessionRestore = (store: SessionStore): SessionRestore => {
  const [status, setStatus] = useState<SessionRestore["status"]>(() =>
    readSessionToken() === null ? "ready" : "loading",
  );
  const request = useRef<AbortController | null>(null);

  const checkSession = useCallback(async (): Promise<void> => {
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    const restored = await restoreSession(store, controller.signal);

    if (!controller.signal.aborted) {
      setStatus(restored ? "ready" : "error");
    }
  }, [store]);

  useEffect(() => {
    void checkSession();

    return () => request.current?.abort();
  }, [checkSession]);

  const retry = useCallback((): void => {
    setStatus("retrying");
    void checkSession();
  }, [checkSession]);

  const sessionWasCleared = status === "error" && readSessionToken() === null;

  return { status: sessionWasCleared ? "ready" : status, retry };
};
