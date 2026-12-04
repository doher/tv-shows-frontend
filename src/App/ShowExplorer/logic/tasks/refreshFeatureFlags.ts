import { getFeatureFlags } from "~/libs/http";

import type { FeatureFlagsStore } from "../stores/featureFlagsStore";

export const refreshFeatureFlags = async (
  store: FeatureFlagsStore,
  signal: AbortSignal,
): Promise<void> => {
  const response = await getFeatureFlags(signal);

  if (signal.aborted || !response.ok) {
    return;
  }

  const { showCardsV2 } = response.data;

  if (typeof showCardsV2 === "boolean") {
    store.setShowCardsV2(showCardsV2);
  }
};
