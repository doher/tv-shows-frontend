import { action, runInAction } from "mobx";
import type { FavoriteState } from "~/App/types/favorites";
import { apiService } from "~/api";
import type { Show } from "~/api/types";
import { favoritesRequests } from "../favorites/favoritesRequests";
import { favoritesStore } from "../stores/favoritesStore";

type RefreshFavoritesResult =
  | { status: "success"; shows: readonly Show[] }
  | { status: "skipped" }
  | { status: "cancelled" }
  | { status: "error" };

export const refreshFavorites = action(
  async (): Promise<RefreshFavoritesResult> => {
    if (favoritesRequests.pending) {
      return { status: "skipped" };
    }

    const signal = favoritesRequests.start();
    if (favoritesStore.confirmed.status === "error") {
      favoritesStore.setConfirmed({ status: "loading" });
    }

    const shows = await apiService.getFavoriteShows(signal);
    if (!favoritesRequests.finish(signal)) {
      return { status: "cancelled" };
    }

    return runInAction((): RefreshFavoritesResult => {
      if (shows !== null) {
        favoritesStore.setConfirmed({ status: "ready", shows });
        return { status: "success", shows };
      }

      const { confirmed } = favoritesStore;
      const stateAfterRefreshFailure: FavoriteState =
        confirmed.status === "ready"
          ? { ...confirmed, refreshFailed: true }
          : { status: "error" };
      favoritesStore.setConfirmed(stateAfterRefreshFailure);
      return { status: "error" };
    });
  },
);
