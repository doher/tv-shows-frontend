import { makeAutoObservable } from "mobx";

export class FeatureFlagsStore {
  private cardsV2Enabled = false;

  constructor() {
    makeAutoObservable(this);
  }

  get showCardsV2(): boolean {
    return this.cardsV2Enabled;
  }

  setShowCardsV2(enabled: boolean): void {
    this.cardsV2Enabled = enabled;
  }
}
