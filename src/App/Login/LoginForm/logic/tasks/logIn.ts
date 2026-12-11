import { login } from "~/libs/http";
import { writeSessionToken } from "~/libs/storage";
import { sessionStore } from "~/stores/sessionStore";

export const logIn = async (
  email: string,
  signal: AbortSignal,
): Promise<boolean> => {
  const session = await login(email, signal);

  if (!session || signal.aborted) {
    return false;
  }

  writeSessionToken(session.token);
  sessionStore.setState({ status: "signedIn", session });

  return true;
};
