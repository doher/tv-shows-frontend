import { useCallback, useEffect, useRef, useState } from "react";

import { getStatusAfterClearingError } from "../utils/getStatusAfterClearingError";
import { runLoginRequest } from "../utils/runLoginRequest";

export type LoginStatus = "idle" | "pending" | "error";

interface LoginRequest {
  status: LoginStatus;
  clearLoginError: () => void;
  requestLogin: (email: string) => Promise<void>;
}

export const useLoginRequest = (): LoginRequest => {
  const [status, setStatus] = useState<LoginStatus>("idle");
  const request = useRef<AbortController | null>(null);

  useEffect(() => () => request.current?.abort(), []);

  const clearLoginError = useCallback((): void => {
    setStatus(getStatusAfterClearingError);
  }, []);

  const requestLogin = useCallback(
    (email: string): Promise<void> =>
      runLoginRequest(email, request, setStatus),
    [],
  );

  return { status, clearLoginError, requestLogin };
};
