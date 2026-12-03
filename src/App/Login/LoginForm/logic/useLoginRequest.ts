import { useCallback, useEffect, useRef, useState } from "react";

import type { LoginFormProps } from "../LoginForm";

export type LoginStatus = "idle" | "pending" | "error";

interface LoginRequest {
  status: LoginStatus;
  resetStatus: () => void;
  submitEmail: (email: string) => Promise<void>;
}

export const useLoginRequest = (
  onLogin: LoginFormProps["onLogin"],
): LoginRequest => {
  const [status, setStatus] = useState<LoginStatus>("idle");
  const request = useRef<AbortController | null>(null);

  useEffect(() => () => request.current?.abort(), []);

  const resetStatus = useCallback((): void => setStatus("idle"), []);

  const submitEmail = useCallback(
    async (email: string): Promise<void> => {
      if (request.current) {
        return;
      }

      const controller = new AbortController();
      request.current = controller;
      setStatus("pending");

      const success = await onLogin(email, controller.signal);
      request.current = null;

      const shouldShowError = !controller.signal.aborted && !success;

      if (shouldShowError) {
        setStatus("error");
      }
    },
    [onLogin],
  );

  return { status, resetStatus, submitEmail };
};
