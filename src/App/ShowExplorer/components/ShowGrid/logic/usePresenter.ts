import { useStoreValue } from "~/libs/state";

import { featureFlagsStore } from "../../../stores/featureFlagsStore";
import type { ShowCardVariant } from "../ShowCard/ShowCard";

interface ShowGridPresenter {
  variant: ShowCardVariant;
}

const getCardVariant = (): ShowCardVariant =>
  featureFlagsStore.flags.showCardsV2 ? "poster" : "classic";

export const usePresenter = (): ShowGridPresenter => {
  const variant = useStoreValue(getCardVariant);

  return { variant };
};
