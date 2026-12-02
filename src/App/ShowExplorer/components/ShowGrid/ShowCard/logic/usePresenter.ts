import { useCallback } from "react";

import type { ShowCardProps } from "../ShowCard";
import { formatShowMetadata } from "./formatShowMetadata";

interface ShowCardPresenter {
  metadata: string;
  handleToggle: () => void;
}

export const usePresenter = (
  show: ShowCardProps["show"],
  onToggle: ShowCardProps["onToggle"],
): ShowCardPresenter => {
  const handleToggle = useCallback(() => onToggle?.(show), [onToggle, show]);

  return { metadata: formatShowMetadata(show), handleToggle };
};
