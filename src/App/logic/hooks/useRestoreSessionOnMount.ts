import { useCallback, useEffect, useRef } from "react";

import { restoreSession } from "../tasks/restoreSession";

interface SessionRestore {
  restoreSession: () => Promise<void>;
}

export const useRestoreSessionOnMount = (): SessionRestore => {
  const request = useRef<AbortController | null>(null);

  const restore = useCallback(async (): Promise<void> => {
    if (request.current !== null) {
      return;
    }

    const controller = new AbortController();
    request.current = controller;

    try {
      await restoreSession(controller.signal);
    } finally {
      if (request.current === controller) {
        request.current = null;
      }
    }
  }, []);

  useEffect(() => {
    void restore();

    return () => {
      request.current?.abort();
      request.current = null;
    };
  }, [restore]);

  return { restoreSession: restore };
};
