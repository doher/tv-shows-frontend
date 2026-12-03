import { memo } from "react";

import { Button } from "~/ui-kit/Button/Button";
import { FeedbackMessage } from "~/ui-kit/FeedbackMessage/FeedbackMessage";

import styles from "./SessionFeedback.module.css";

export interface SessionFeedbackProps {
  status: "loading" | "error" | "retrying";
  onRetry: () => void;
}

export const SessionFeedback = memo(
  ({ status, onRetry }: SessionFeedbackProps) => {
    const failed = status === "error";

    return (
      <div className={styles.root}>
        <FeedbackMessage role={failed ? "alert" : "status"}>
          {failed ? "Не удалось проверить вход." : "Проверяем вход…"}
        </FeedbackMessage>
        {status !== "loading" && (
          <Button
            className="kadr-button-compact"
            onClick={onRetry}
            disabled={status === "retrying"}
          >
            Повторить проверку
          </Button>
        )}
      </div>
    );
  },
);
