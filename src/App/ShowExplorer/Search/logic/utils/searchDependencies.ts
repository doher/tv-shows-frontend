import type { SearchOperations } from "../../stores/searchStore";
import type { SearchRequests } from "./searchRequests";

export interface SearchDependencies {
  readonly search: SearchOperations;
  readonly requests: SearchRequests;
}
