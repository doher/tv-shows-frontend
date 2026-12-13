import type { ToastMessage } from "~/ui-kit/Toast/types";

import { useFavoritesNotice } from "./hooks/useFavoritesNotice";

interface FavoritesNoticePresenter {
  notice: ToastMessage | null;
}

export const usePresenter = (active: boolean): FavoritesNoticePresenter => {
  const notice = useFavoritesNotice(active);

  return { notice };
};
