import type { ShowCardProps } from "../ShowCard/ShowCard";
import type { ShowGridProps } from "../ShowGrid";
import { getFavorite } from "./getFavorite";

interface ShowGridPresenter {
  cards: Omit<ShowCardProps, "ref">[];
}

export const usePresenter = ({
  shows,
  favoriteActions,
}: Pick<ShowGridProps, "shows" | "favoriteActions">): ShowGridPresenter => {
  const cards = shows.map((show) => ({
    show,
    favorite: getFavorite(show, favoriteActions),
  }));

  return { cards };
};
