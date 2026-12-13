import type { SearchStore } from "../searchStore";

export const getQuery = (store: SearchStore): string => store.query;
