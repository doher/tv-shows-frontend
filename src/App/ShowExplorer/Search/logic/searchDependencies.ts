import type { SearchStore } from "../stores/searchStore";
import type { SearchRequests } from "./searchRequests";

export interface SearchDependencies {
  readonly store: SearchStore;
  readonly requests: SearchRequests;
}
