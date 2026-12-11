import type { LoginStatus } from "../hooks/useLoginRequest";

export const getStatusAfterClearingError = (
  status: LoginStatus,
): LoginStatus => {
  if (status === "error") {
    return "idle";
  }

  return status;
};
