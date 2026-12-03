import { memo } from "react";

import styles from "./ShowCardInfo.module.css";

interface ShowCardInfoProps {
  name: string;
  metadata: string;
}

export const ShowCardInfo = memo(({ name, metadata }: ShowCardInfoProps) => (
  <div className={styles.info}>
    <h3 className={styles.title} title={name}>
      {name}
    </h3>
    {metadata && (
      <p className={styles.metadata} title={metadata}>
        {metadata}
      </p>
    )}
  </div>
));
