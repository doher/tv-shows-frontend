import { computed } from "mobx";
import { useCallback, useMemo } from "react";

import type { ShowCardProps } from "../ShowCard";
import { formatShowMetadata } from "./formatShowMetadata";

interface ShowCardPresenter {
  metadata: string;
  favoriteStatus: boolean | undefined;
  handleToggle: () => void;
}

export const usePresenter = ({
  show,
  isFavorite,
  onToggle,
}: Omit<ShowCardProps, "ref">): ShowCardPresenter => {
  const favoriteStatus = useMemo(
    () => computed(() => isFavorite?.(show)),
    [isFavorite, show],
  );
  const handleToggle = useCallback((): void => {
    onToggle?.(show);
  }, [onToggle, show]);

  return {
    metadata: formatShowMetadata(show),
    favoriteStatus: onToggle ? favoriteStatus.get() : undefined,
    handleToggle,
  };
};
