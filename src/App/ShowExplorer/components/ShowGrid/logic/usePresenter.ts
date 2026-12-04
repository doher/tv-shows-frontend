import { useStoreValue } from "~/libs/state";

import type { ShowCardVariant } from "../ShowCard/ShowCard";

interface ShowGridPresenter {
  variant: ShowCardVariant;
}

export const usePresenter = (
  getCardVariant: () => ShowCardVariant,
): ShowGridPresenter => {
  const variant = useStoreValue(getCardVariant);

  return { variant };
};
