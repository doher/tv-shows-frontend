import { FeedbackMessage } from "~/ui-kit/FeedbackMessage/FeedbackMessage";

import {
  RetrySearchButton,
  type RetrySearchButtonProps,
} from "./RetrySearchButton/RetrySearchButton";

import styles from "./SearchFeedback.module.css";

export type SearchFeedbackProps =
  | { kind: "status"; message: string }
  | ({ kind: "error"; message: string } & RetrySearchButtonProps);

export const SearchFeedback = ({
  message,
  ...feedback
}: SearchFeedbackProps) => (
  <div className={styles.feedback}>
    <FeedbackMessage
      key={feedback.kind}
      role={feedback.kind === "error" ? "alert" : "status"}
    >
      {message}
    </FeedbackMessage>
    {feedback.kind === "error" && (
      <RetrySearchButton
        retryButton={feedback.retryButton}
        onRetry={feedback.onRetry}
      />
    )}
  </div>
);
