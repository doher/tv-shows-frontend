import { memo } from "react";

import { Button } from "~/ui-kit/Button/Button";
import { FeedbackMessage } from "~/ui-kit/FeedbackMessage/FeedbackMessage";

import { usePresenter } from "./logic/usePresenter";

import styles from "./SessionFeedback.module.css";

interface SessionFeedbackProps {
  onRetry: () => void;
}

export const SessionFeedback = memo(({ onRetry }: SessionFeedbackProps) => {
  const { feedback } = usePresenter();

  if (feedback === null) {
    return null;
  }

  return (
    <div className={styles.root}>
      <FeedbackMessage role={feedback.role}>{feedback.message}</FeedbackMessage>
      {feedback.retryButtonState !== "hidden" && (
        <Button
          className="kadr-button-compact"
          onClick={onRetry}
          disabled={feedback.retryButtonState === "disabled"}
        >
          Повторить проверку
        </Button>
      )}
    </div>
  );
});
