import { getCurrentUser } from "./methods/getCurrentUser";
import { getFavoriteShows } from "./methods/getFavoriteShows";
import { getSearchPage } from "./methods/getSearchPage";
import { login } from "./methods/login";
import { logout } from "./methods/logout";
import { setFavorite } from "./methods/setFavorite";

export const apiService = {
  getCurrentUser,
  getFavoriteShows,
  getSearchPage,
  login,
  logout,
  setFavorite,
};
