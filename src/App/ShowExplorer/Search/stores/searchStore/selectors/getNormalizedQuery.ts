import type { SearchStore } from "../searchStore";

export const getNormalizedQuery = (store: SearchStore): string =>
  store.query.trim();
