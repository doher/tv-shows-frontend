import { requestJson } from "../../core/requestJson";
import { apiBaseUrl } from "../apiBaseUrl";
import { createAuthorizationHeaders } from "../createAuthorizationHeaders";
import {
  getSessionRequestError,
  type SessionRequestResult,
} from "../session/sessionRequestResult";
import type { FavoriteList, Show } from "../types";

export const getFavoriteShows = async (
  signal: AbortSignal,
  token: string,
): Promise<SessionRequestResult<readonly Show[]>> => {
  const response = await requestJson<FavoriteList>(`${apiBaseUrl}/favorites`, {
    headers: createAuthorizationHeaders(token),
    signal,
  });

  return response.ok
    ? { status: "success", value: response.data.shows }
    : { status: getSessionRequestError(response.status) };
};
