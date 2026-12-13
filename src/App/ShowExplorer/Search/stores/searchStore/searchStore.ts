import type { SearchState } from "../../types";

export class SearchStore {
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
