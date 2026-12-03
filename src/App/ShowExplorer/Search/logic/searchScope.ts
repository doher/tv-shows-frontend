import { SearchRequests } from "./searchRequests";
import { SearchStore } from "./stores/searchStore";

export class SearchScope {
  readonly store = new SearchStore();
  readonly requests = new SearchRequests();
}
