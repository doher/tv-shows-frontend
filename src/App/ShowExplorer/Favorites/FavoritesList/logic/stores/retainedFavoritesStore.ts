import type { Show } from "~/libs/http";
import { createStore } from "~/libs/state";

class RetainedFavoritesStore {
  private retainedShows: ReadonlyMap<number, Show> = new Map();

  get shows(): ReadonlyMap<number, Show> {
    return this.retainedShows;
  }

  setShows(shows: ReadonlyMap<number, Show>): void {
    this.retainedShows = shows;
  }
}

export type { RetainedFavoritesStore };

export const createRetainedFavoritesStore = (): RetainedFavoritesStore =>
  createStore(new RetainedFavoritesStore(), "reference");
