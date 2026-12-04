import { useEffect } from "react";

import type { SubscribeToFeatureFlags } from "./createFeatureFlagsSubscription";

interface FeatureFlagsWriter<TFlags> {
  setFlags(flags: TFlags): void;
}

export const useFeatureFlags = <TFlags>(
  store: FeatureFlagsWriter<TFlags>,
  subscribe: SubscribeToFeatureFlags<TFlags>,
): void => {
  useEffect(
    () => subscribe((flags) => store.setFlags(flags)),
    [store, subscribe],
  );
};
