import {
  RetrySearchButton,
  type RetrySearchButtonProps,
} from "./RetrySearchButton/RetrySearchButton";
import styles from "./SearchFeedback.module.css";
import { SearchFeedbackMessage } from "./SearchFeedbackMessage/SearchFeedbackMessage";

export type SearchFeedbackProps =
  | { kind: "status"; message: string }
  | ({ kind: "error"; message: string } & RetrySearchButtonProps);

export const SearchFeedback = ({
  message,
  ...feedback
}: SearchFeedbackProps) => (
  <div className={styles.feedback}>
    <SearchFeedbackMessage kind={feedback.kind} message={message} />
    {feedback.kind === "error" && (
      <RetrySearchButton
        retryButton={feedback.retryButton}
        onRetry={feedback.onRetry}
      />
    )}
  </div>
);
