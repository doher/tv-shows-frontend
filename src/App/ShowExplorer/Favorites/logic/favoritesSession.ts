import { type ApiResponse, HTTP_UNAUTHORIZED } from "~/api/types";

import { FavoritesRequests } from "./favoritesRequests";
import { FavoritesStore } from "./stores/favoritesStore";

export class FavoritesSession {
  readonly store = new FavoritesStore();
  readonly requests = new FavoritesRequests();

  constructor(
    readonly token: string,
    private readonly onSessionExpired: () => void,
  ) {}

  handleUnauthorized(response: ApiResponse<unknown>): boolean {
    if (response.ok || response.status !== HTTP_UNAUTHORIZED) {
      return false;
    }

    this.onSessionExpired();

    return true;
  }
}
