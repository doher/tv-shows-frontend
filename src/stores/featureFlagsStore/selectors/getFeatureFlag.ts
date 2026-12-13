import type { FeatureFlags } from "~/libs/featureFlags";

import { featureFlagsStore } from "../featureFlagsStore";

export const getFeatureFlag = <Key extends keyof FeatureFlags>(
  key: Key,
): FeatureFlags[Key] => featureFlagsStore.flags[key];
