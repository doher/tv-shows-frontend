import { memo } from "react";

import { Toast } from "~/ui-kit/Toast/Toast";

import { usePresenter } from "./logic/usePresenter";

import styles from "./FavoritesNotice.module.css";

interface FavoritesNoticeProps {
  active: boolean;
}

export const FavoritesNotice = memo(({ active }: FavoritesNoticeProps) => {
  const { notice } = usePresenter(active);

  return (
    <div className={styles.region} hidden={!active}>
      <Toast notice={notice} />
    </div>
  );
});
