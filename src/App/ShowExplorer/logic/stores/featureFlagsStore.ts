import type { FeatureFlags } from "~/libs/http";
import { createStore } from "~/libs/state";

class FeatureFlagsStore {
  private current: FeatureFlags = { showCardsV2: false };

  get flags(): FeatureFlags {
    return this.current;
  }

  setFlags(flags: FeatureFlags): void {
    this.current = flags;
  }
}

export type { FeatureFlagsStore };

export const createFeatureFlagsStore = (): FeatureFlagsStore =>
  createStore(new FeatureFlagsStore());
