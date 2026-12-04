import { useStoreValue } from "~/libs/state";
import type { ToastMessage } from "~/ui-kit/Toast/types";

import type { FavoritesModel } from "../../../types";

interface FavoritesNoticePresenter {
  notice: ToastMessage | null;
}

const noNotice = (): null => null;

export const usePresenter = (
  getNotice: FavoritesModel["getNotice"],
  active: boolean,
): FavoritesNoticePresenter => {
  const notice = useStoreValue(active ? getNotice : noNotice);

  return { notice };
};
