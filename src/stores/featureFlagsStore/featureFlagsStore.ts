import { DEFAULT_FEATURE_FLAGS, type FeatureFlags } from "~/libs/featureFlags";
import { createStore } from "~/libs/state";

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
