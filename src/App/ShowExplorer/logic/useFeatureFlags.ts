import { useEffect, useState } from "react";

import { FeatureFlagsStore } from "./stores/featureFlagsStore";
import { refreshFeatureFlags } from "./tasks/refreshFeatureFlags";

const POLL_INTERVAL_MS = 3_000;

export const useFeatureFlags = (): FeatureFlagsStore => {
  const [store] = useState(() => new FeatureFlagsStore());

  useEffect(() => {
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout>;

    const poll = async (): Promise<void> => {
      await refreshFeatureFlags(store, controller.signal);

      if (!controller.signal.aborted) {
        timer = setTimeout(poll, POLL_INTERVAL_MS);
      }
    };

    void poll();

    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [store]);

  return store;
};
