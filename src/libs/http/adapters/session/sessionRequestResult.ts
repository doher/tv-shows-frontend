import { HTTP_UNAUTHORIZED } from "../../core/response";

type SessionRequestError = "sessionExpired" | "error";

export type SessionRequestResult<T> =
  | { readonly status: "success"; readonly value: T }
  | { readonly status: SessionRequestError };

export const getSessionRequestError = (
  httpStatus: number | undefined,
): SessionRequestError =>
  httpStatus === HTTP_UNAUTHORIZED ? "sessionExpired" : "error";
