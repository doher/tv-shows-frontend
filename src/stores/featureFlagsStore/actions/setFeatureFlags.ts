import type { FeatureFlags } from "~/libs/featureFlags";
import { createStoreAction } from "~/libs/state";

import { featureFlagsStore } from "../featureFlagsStore";

export const setFeatureFlags = createStoreAction(
  (flags: FeatureFlags): void => {
    featureFlagsStore.setFlags(flags);
  },
);
