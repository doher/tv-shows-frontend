import type { SearchRequests } from "./searchRequests";
import type { SearchStore } from "./stores/searchStore";

export interface SearchDependencies {
  readonly store: SearchStore;
  readonly requests: SearchRequests;
}
