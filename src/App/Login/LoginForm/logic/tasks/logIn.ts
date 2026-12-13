import { login } from "~/libs/http";
import { writeSessionToken } from "~/libs/storage";
import { setSession } from "~/stores/sessionStore";

export const logIn = async (
  email: string,
  signal: AbortSignal,
): Promise<boolean> => {
  const session = await login(email, signal);

  if (!session || signal.aborted) {
    return false;
  }

  writeSessionToken(session.token);
  setSession(session);

  return true;
};
