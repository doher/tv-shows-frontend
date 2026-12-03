import { computed } from "mobx";

import { type ApiResponse, HTTP_UNAUTHORIZED, type Show } from "~/api/types";
import type { ToastMessage } from "~/ui-kit/Toast/types";

import { FavoritesListRequest } from "./favoritesListRequest";
import { FavoritesStore } from "./stores/favoritesStore";

export class FavoritesSession {
  readonly store = new FavoritesStore();
  readonly listRequest = new FavoritesListRequest();
  private readonly confirmedIds = computed(
    (): ReadonlySet<number> | undefined => {
      const confirmed = this.store.confirmed;
      if (confirmed.status !== "ready") {
        return undefined;
      }

      return new Set(confirmed.shows.map((show) => show.id));
    },
  );
  private lastNoticeId = 0;

  constructor(
    readonly token: string,
    private readonly onSessionExpired: (token: string) => void,
  ) {}

  isFavorite(show: Show): boolean {
    const pending = this.store.changes.get(show.id);
    if (pending !== undefined) {
      return pending !== null;
    }

    return this.confirmedIds.get()?.has(show.id) ?? show.isFavorite;
  }

  showNotice(kind: ToastMessage["kind"], message: string): void {
    this.lastNoticeId += 1;
    this.store.setNotice({ id: this.lastNoticeId, kind, message });
  }

  handleUnauthorized(response: ApiResponse<unknown>): boolean {
    if (response.ok || response.status !== HTTP_UNAUTHORIZED) {
      return false;
    }

    this.onSessionExpired(this.token);

    return true;
  }
}
