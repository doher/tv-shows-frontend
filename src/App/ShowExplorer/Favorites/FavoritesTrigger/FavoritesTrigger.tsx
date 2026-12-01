import type { Ref } from "react";

import { Button } from "~/ui-kit/Button/Button";
import { StarIcon } from "~/ui-kit/StarIcon/StarIcon";

import styles from "./FavoritesTrigger.module.css";

export interface FavoritesTriggerProps {
  ref: Ref<HTMLButtonElement>;
  count: number | null;
  isOpen: boolean;
  panelId: string;
  onOpen: () => void;
}

export const FavoritesTrigger = ({
  ref,
  count,
  isOpen,
  panelId,
  onOpen,
}: FavoritesTriggerProps) => (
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
