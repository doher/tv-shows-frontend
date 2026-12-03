import { memo } from "react";

import styles from "./FeedbackMessage.module.css";

interface FeedbackMessageProps {
  role?: "status" | "alert";
  children: string;
}

export const FeedbackMessage = memo(
  ({ role, children }: FeedbackMessageProps) => (
    <p className={styles.message} role={role}>
      {children}
    </p>
  ),
);
