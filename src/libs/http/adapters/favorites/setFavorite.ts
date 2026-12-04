import { requestJson } from "../../core/requestJson";
import { apiBaseUrl } from "../apiBaseUrl";
import { createAuthorizationHeaders } from "../createAuthorizationHeaders";
import {
  getSessionRequestError,
  type SessionRequestResult,
} from "../session/sessionRequestResult";
import type { FavoriteUpdate } from "../types";

export const setFavorite = async (
  id: number,
  shouldFavorite: boolean,
  token: string,
): Promise<SessionRequestResult<FavoriteUpdate>> => {
  const method = shouldFavorite ? "PUT" : "DELETE";

  const response = await requestJson<FavoriteUpdate>(
    `${apiBaseUrl}/favorites/${id}`,
    {
      method,
      headers: createAuthorizationHeaders(token),
    },
  );

  return response.ok
    ? { status: "success", value: response.data }
    : { status: getSessionRequestError(response.status) };
};
