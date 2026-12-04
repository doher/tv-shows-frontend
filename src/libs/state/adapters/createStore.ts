import { observeStore, type StoreComparison } from "../core/mobxState";

export const createStore = <T extends object>(
  model: T,
  comparison: StoreComparison = "structural",
): T => observeStore(model, comparison);
