import type { FeatureFlags } from "~/libs/http";
import { createStore } from "~/libs/state";

export const DEFAULT_FEATURE_FLAGS: FeatureFlags = { showCardsV2: false };

class FeatureFlagsStore {
  private current: FeatureFlags = DEFAULT_FEATURE_FLAGS;

  get flags(): FeatureFlags {
    return this.current;
  }

  setFlags(flags: FeatureFlags): void {
    this.current = flags;
  }
}

export const featureFlagsStore = createStore(new FeatureFlagsStore());
