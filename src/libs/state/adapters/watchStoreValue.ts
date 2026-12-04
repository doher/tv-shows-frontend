import { subscribeToValue } from "../core/mobxState";

export const watchStoreValue = <T>(
  read: () => T,
  onValue: (value: T) => void,
): (() => void) => subscribeToValue(read, onValue, true);
