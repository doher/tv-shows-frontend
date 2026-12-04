import { makeAutoObservable, observableStruct } from "mobx";

import type { FeatureFlags } from "~/libs/http";

export class FeatureFlagsStore {
  private current: FeatureFlags = { showCardsV2: false };

  constructor() {
    makeAutoObservable<this, "current">(this, { current: observableStruct });
  }

  get flags(): FeatureFlags {
    return this.current;
  }

  setFlags(flags: FeatureFlags): void {
    this.current = flags;
  }
}
