import { observer } from "mobx-react-lite";

import { Toast } from "~/ui-kit/Toast/Toast";

import type { FavoritesModel } from "../../types";

import styles from "./FavoritesNotice.module.css";

interface FavoritesNoticeProps {
  model: Pick<FavoritesModel, "notice">;
  active: boolean;
}

export const FavoritesNotice = observer(
  ({ model, active }: FavoritesNoticeProps) => (
    <div className={styles.region} hidden={!active}>
      <Toast notice={active ? model.notice : null} />
    </div>
  ),
);
