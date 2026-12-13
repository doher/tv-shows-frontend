import type { Show } from "~/libs/http";

export class RetainedFavoritesStore {
  private retainedShows: ReadonlyMap<number, Show> = new Map();

  get shows(): ReadonlyMap<number, Show> {
    return this.retainedShows;
  }

  setShows(shows: ReadonlyMap<number, Show>): void {
    this.retainedShows = shows;
  }
}
