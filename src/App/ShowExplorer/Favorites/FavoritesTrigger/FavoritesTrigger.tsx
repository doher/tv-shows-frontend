import { observer } from "mobx-react-lite";
import type { Ref } from "react";

import { Button } from "~/ui-kit/Button/Button";
import { StarIcon } from "~/ui-kit/StarIcon/StarIcon";

import type { FavoritesModel } from "../../types";

import styles from "./FavoritesTrigger.module.css";

interface FavoritesTriggerProps {
  model: Pick<FavoritesModel, "count">;
  ref: Ref<HTMLButtonElement>;
  isOpen: boolean;
  panelId: string;
  onOpen: () => void;
}

export const FavoritesTrigger = observer(
  ({ model, ref, isOpen, panelId, onOpen }: FavoritesTriggerProps) => {
    const { count } = model;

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
