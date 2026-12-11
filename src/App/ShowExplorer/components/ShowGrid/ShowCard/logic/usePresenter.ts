import { useMemo } from "react";

import type { Show } from "~/libs/http";

import { formatShowMetadata } from "./utils/formatShowMetadata";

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
