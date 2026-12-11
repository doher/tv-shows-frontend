import type { LoginStatus } from "../hooks/useLoginRequest";
import { logIn } from "../tasks/logIn";

export const runLoginRequest = async (
  email: string,
  request: { current: AbortController | null },
  setStatus: (status: LoginStatus) => void,
): Promise<void> => {
  if (request.current) {
    return;
  }

  const controller = new AbortController();
  request.current = controller;
  setStatus("pending");

  const didLogIn = await logIn(email, controller.signal);
  request.current = null;

  if (!didLogIn && !controller.signal.aborted) {
    setStatus("error");
  }
};
