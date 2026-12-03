import { useMemo } from "react";

import type { Show } from "~/api/types";

import { formatShowMetadata } from "./formatShowMetadata";

interface ShowCardPresenter {
  metadata: string;
}

export const usePresenter = (
  premiered: Show["premiered"],
  genres: Show["genres"],
): ShowCardPresenter => {
  const metadata = useMemo(
    () => formatShowMetadata({ premiered, genres }),
    [premiered, genres],
  );

  return { metadata };
};
