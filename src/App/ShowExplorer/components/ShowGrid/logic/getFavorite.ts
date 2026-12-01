import type { Show } from "~/api/types";

import type { ShowCardProps } from "../ShowCard/ShowCard";
import type { ShowGridProps } from "../ShowGrid";

export const getFavorite = (
  show: Show,
  actions: ShowGridProps["favoriteActions"],
): ShowCardProps["favorite"] => {
  if (!actions) {
    return null;
  }

  return {
    isFavorite: actions.isFavorite(show),
    onToggle: () => actions.onToggle(show),
  };
};
