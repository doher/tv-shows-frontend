import {
  createFeatureFlagsSubscription,
  useFeatureFlags as useFlagSubscription,
} from "~/libs/featureFlags";
import { getFeatureFlags } from "~/libs/http";

import type { FeatureFlagsStore } from "./stores/featureFlagsStore";

const subscribeToFeatureFlags = createFeatureFlagsSubscription(getFeatureFlags);

export const useFeatureFlags = (store: FeatureFlagsStore): void => {
  useFlagSubscription(store, subscribeToFeatureFlags);
};
