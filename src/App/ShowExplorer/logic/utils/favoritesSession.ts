import type { ToastMessage } from "~/ui-kit/Toast/types";

import { createFavoritesOperations } from "../../stores/favoritesStore";
import type { ClearSession } from "../../types";
import { FavoritesListRequest } from "./favoritesListRequest";

export class FavoritesSession {
  readonly favorites = createFavoritesOperations();
  readonly listRequest = new FavoritesListRequest();
  private lastNoticeId = 0;

  constructor(
    readonly token: string,
    readonly clearSession: ClearSession,
  ) {}

  showNotice(kind: ToastMessage["kind"], message: string): void {
    this.lastNoticeId += 1;
    this.favorites.showNotice({ id: this.lastNoticeId, kind, message });
  }
}
