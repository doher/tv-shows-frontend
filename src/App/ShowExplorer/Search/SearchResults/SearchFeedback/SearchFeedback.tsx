import { memo, type ReactNode } from "react";

import { FeedbackMessage } from "~/ui-kit/FeedbackMessage/FeedbackMessage";

import styles from "./SearchFeedback.module.css";

export interface SearchFeedbackProps {
  role: "status" | "alert";
  message: string;
  children?: ReactNode;
}

export const SearchFeedback = memo(
  ({ role, message, children }: SearchFeedbackProps) => (
    <div className={styles.feedback}>
      <FeedbackMessage key={role} role={role}>
        {message}
      </FeedbackMessage>
      {children}
    </div>
  ),
);
