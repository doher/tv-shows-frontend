import { createStore } from "~/libs/state";

import type { SearchState } from "../../types";

class SearchStore {
  private queryValue = "";
  private searchValue: SearchState = { status: "idle" };

  get query(): string {
    return this.queryValue;
  }

  setQuery(value: string): void {
    this.queryValue = value;
  }

  get search(): SearchState {
    return this.searchValue;
  }

  setSearch(value: SearchState): void {
    this.searchValue = value;
  }
}

export type { SearchStore };

export const createSearchStore = (): SearchStore =>
  createStore(new SearchStore(), "reference");
