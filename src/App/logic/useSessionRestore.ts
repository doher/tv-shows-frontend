import { useCallback, useEffect, useRef, useState } from "react";

import type { SessionFeedbackProps } from "../SessionFeedback/SessionFeedback";
import { readSessionToken } from "./sessionToken";
import { restoreSession } from "./tasks/restoreSession";

interface SessionRestore {
  status: SessionFeedbackProps["status"];
  retry: () => void;
}

export const useSessionRestore = (): SessionRestore => {
  const [status, setStatus] = useState<SessionRestore["status"]>(() =>
    readSessionToken() === null ? "ready" : "loading",
  );
  const request = useRef<AbortController | null>(null);

  const checkSession = useCallback(async (): Promise<void> => {
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    const restored = await restoreSession(controller.signal);

    if (!controller.signal.aborted) {
      setStatus(restored ? "ready" : "error");
    }
  }, []);

  useEffect(() => {
    void checkSession();

    return () => request.current?.abort();
  }, [checkSession]);

  const retry = (): void => {
    setStatus("retrying");
    void checkSession();
  };

  const sessionWasCleared = status === "error" && readSessionToken() === null;

  return { status: sessionWasCleared ? "ready" : status, retry };
};
