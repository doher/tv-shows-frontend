import { memo, type Ref } from "react";

import { Button } from "~/ui-kit/Button/Button";
import { StarIcon } from "~/ui-kit/StarIcon/StarIcon";

import { usePresenter } from "./logic/usePresenter";

import styles from "./FavoritesTrigger.module.css";

interface FavoritesTriggerProps {
  ref: Ref<HTMLButtonElement>;
  isOpen: boolean;
  panelId: string;
  onOpen: () => void;
}

export const FavoritesTrigger = memo(
  ({ ref, isOpen, panelId, onOpen }: FavoritesTriggerProps) => {
    const { count } = usePresenter();

    return (
      <Button
        className={styles.toggle}
        ref={ref}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onOpen}
      >
        <StarIcon variant="filled-amber" />
        Избранное
        {count !== null && <span className={styles.count}>{count}</span>}
      </Button>
    );
  },
);
