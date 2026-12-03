import { memo } from "react";

import type { ToastMessage } from "./types";

import styles from "./Toast.module.css";

interface ToastProps {
  notice: ToastMessage | null;
}

export const Toast = memo(({ notice }: ToastProps) => (
  <div className={styles.root}>
    <div role="status">
      {notice?.kind === "success" && (
        <p className={styles.message} key={notice.id}>
          {notice.message}
        </p>
      )}
    </div>
    <div role="alert">
      {notice?.kind === "error" && (
        <p className={`${styles.message} ${styles.error}`} key={notice.id}>
          {notice.message}
        </p>
      )}
    </div>
  </div>
));
