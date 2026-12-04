import { action } from "mobx";

export const createStoreAction = <Args extends unknown[], Result>(
  update: (...args: Args) => Result,
): ((...args: Args) => Result) => action(update);
