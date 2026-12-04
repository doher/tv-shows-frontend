import type { Show } from "~/libs/http";
import { createStore } from "~/libs/state";
import type { ToastMessage } from "~/ui-kit/Toast/types";

import type { FavoriteState } from "../../types";

class FavoritesStore {
  private savedList: FavoriteState = { status: "loading" };
  private pendingChanges: ReadonlyMap<number, Show | null> = new Map();
  private currentNotice: ToastMessage | null = null;

  get confirmed(): FavoriteState {
    return this.savedList;
  }

  setConfirmed(list: FavoriteState): void {
    this.savedList = list;
  }

  get changes(): ReadonlyMap<number, Show | null> {
    return this.pendingChanges;
  }

  setChanges(changes: ReadonlyMap<number, Show | null>): void {
    this.pendingChanges = changes;
  }

  get notice(): ToastMessage | null {
    return this.currentNotice;
  }

  setNotice(notice: ToastMessage | null): void {
    this.currentNotice = notice;
  }
}

export type { FavoritesStore };

export const createFavoritesStore = (): FavoritesStore =>
  createStore(new FavoritesStore(), "reference");
