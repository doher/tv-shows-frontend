import { useEffect } from "react";

import { pollForUpdates } from "~/libs/featureFlags";
import { getFeatureFlags } from "~/libs/http";
import { resetFeatureFlags, setFeatureFlags } from "~/stores/featureFlagsStore";

const POLL_INTERVAL_MS = 3_000;

export const usePresenter = (): void => {
  useEffect(() => {
    const stop = pollForUpdates(
      getFeatureFlags,
      setFeatureFlags,
      POLL_INTERVAL_MS,
    );

    return () => {
      stop();
      resetFeatureFlags();
    };
  }, []);
};
