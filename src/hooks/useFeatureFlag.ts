import { useCallback } from "react";

import type { FeatureFlags } from "~/libs/featureFlags";
import { useStoreValue } from "~/libs/state";
import { getFeatureFlag } from "~/stores/featureFlagsStore";

export const useFeatureFlag = <Key extends keyof FeatureFlags>(
  key: Key,
): FeatureFlags[Key] => {
  const readFlag = useCallback(() => getFeatureFlag(key), [key]);

  return useStoreValue(readFlag);
};
