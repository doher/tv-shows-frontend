import { useCallback, useSyncExternalStore } from "react";

import { subscribeToValue } from "../core/mobxState";

export const useStoreValue = <T>(read: () => T): T => {
  const subscribe = useCallback(
    (notify: () => void) => subscribeToValue(read, notify),
    [read],
  );

  return useSyncExternalStore(subscribe, read, read);
};
