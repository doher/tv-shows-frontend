import type { Show } from "~/libs/http";
import { createStoreSelector } from "~/libs/state";
import type { ToastMessage } from "~/ui-kit/Toast/types";

import { FavoritesListRequest } from "./favoritesListRequest";
import { createFavoritesStore } from "./stores/favoritesStore";

export class FavoritesSession {
  readonly store = createFavoritesStore();
  readonly listRequest = new FavoritesListRequest();
  private readonly getConfirmedIds = createStoreSelector(
    () => this.store.confirmed,
    (confirmed): ReadonlySet<number> | undefined => {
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

    return this.getConfirmedIds()?.has(show.id) ?? show.isFavorite;
  }

  showNotice(kind: ToastMessage["kind"], message: string): void {
    this.lastNoticeId += 1;
    this.store.setNotice({ id: this.lastNoticeId, kind, message });
  }

  expire(): void {
    this.onSessionExpired(this.token);
  }
}
