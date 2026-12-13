import { useMemo } from "react";

import { useFeatureFlag } from "~/hooks/useFeatureFlag";
import type { Show } from "~/libs/http";

import type { ShowCardVariant } from "../ShowCard";
import { formatShowMetadata } from "./utils/formatShowMetadata";

interface ShowCardPresenter {
  metadata: string;
  variant: ShowCardVariant;
}

export const usePresenter = (
  premiered: Show["premiered"],
  genres: Show["genres"],
): ShowCardPresenter => {
  const variant = useFeatureFlag("cardVariant");
  const metadata = useMemo(
    () => formatShowMetadata({ premiered, genres }),
    [premiered, genres],
  );

  return { metadata, variant };
};
