import { DEFAULT_FEATURE_FLAGS } from "~/libs/featureFlags";
import { createStoreAction } from "~/libs/state";

import { featureFlagsStore } from "../featureFlagsStore";

export const resetFeatureFlags = createStoreAction((): void => {
  featureFlagsStore.setFlags(DEFAULT_FEATURE_FLAGS);
});
