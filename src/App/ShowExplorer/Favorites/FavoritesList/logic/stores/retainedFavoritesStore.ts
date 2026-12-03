import { makeAutoObservable } from "mobx";

import type { Show } from "~/api/types";

export class RetainedFavoritesStore {
  private retainedShows: ReadonlyMap<number, Show> = new Map();

  constructor() {
    makeAutoObservable(this, {}, { deep: false });
  }

  get shows(): ReadonlyMap<number, Show> {
    return this.retainedShows;
  }

  setShows(shows: ReadonlyMap<number, Show>): void {
    this.retainedShows = shows;
  }
}
