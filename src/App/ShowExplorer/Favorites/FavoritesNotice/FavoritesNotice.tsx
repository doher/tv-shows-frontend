import { memo } from "react";

import { Toast } from "~/ui-kit/Toast/Toast";

import type { FavoritesModel } from "../../types";
import { usePresenter } from "./logic/usePresenter";

import styles from "./FavoritesNotice.module.css";

interface FavoritesNoticeProps {
  model: Pick<FavoritesModel, "getNotice">;
  active: boolean;
}

export const FavoritesNotice = memo(
  ({ model, active }: FavoritesNoticeProps) => {
    const { notice } = usePresenter(model.getNotice, active);

    return (
      <div className={styles.region} hidden={!active}>
        <Toast notice={notice} />
      </div>
    );
  },
);
