import { memo } from "react";

import type { ShowCardVariant } from "../ShowCard";

import styles from "./ShowCardInfo.module.css";

interface ShowCardInfoProps {
  name: string;
  metadata: string;
  variant: ShowCardVariant;
}

export const ShowCardInfo = memo(
  ({ name, metadata, variant }: ShowCardInfoProps) => (
    <div className={styles.info} data-variant={variant}>
      <h3 className={styles.title} title={name}>
        {name}
      </h3>
      {metadata && (
        <p className={styles.metadata} title={metadata}>
          {metadata}
        </p>
      )}
    </div>
  ),
);
