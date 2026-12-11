import { useEffect } from "react";

import {
  createFeatureFlagsSubscription,
  useFeatureFlags as useFlagSubscription,
} from "~/libs/featureFlags";
import { getFeatureFlags } from "~/libs/http";

import {
  DEFAULT_FEATURE_FLAGS,
  featureFlagsStore,
} from "../../stores/featureFlagsStore";

const subscribeToFeatureFlags = createFeatureFlagsSubscription(getFeatureFlags);

export const useFeatureFlags = (): void => {
  useFlagSubscription(featureFlagsStore, subscribeToFeatureFlags);
  useEffect(() => () => featureFlagsStore.setFlags(DEFAULT_FEATURE_FLAGS), []);
};
