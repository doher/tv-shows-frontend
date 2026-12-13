import { useContext } from "react";

import type { FavoritesModel } from "../types";
import { FavoritesContext } from "./favoritesContext";

export const useFavorites = (): FavoritesModel => {
  const favorites = useContext(FavoritesContext);

  if (!favorites) {
    throw new Error("Favorites require an active session.");
  }

  return favorites;
};
