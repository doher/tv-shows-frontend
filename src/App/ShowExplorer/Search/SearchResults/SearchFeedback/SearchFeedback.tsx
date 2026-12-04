import { memo, type Ref } from "react";

import type { SearchErrorReason } from "~/libs/http";
import { Button } from "~/ui-kit/Button/Button";
import { FeedbackMessage } from "~/ui-kit/FeedbackMessage/FeedbackMessage";

import styles from "./SearchFeedback.module.css";

interface SearchFeedbackProps {
  errorReason?: SearchErrorReason;
  retryButton: Ref<HTMLButtonElement>;
  onRetry?: () => void;
}

const errorMessages: Record<SearchErrorReason, string> = {
  rateLimited: "Слишком много запросов. Попробуйте через несколько секунд.",
  requestFailed: "Не удалось загрузить сериалы. Попробуйте ещё раз.",
};

export const SearchFeedback = memo(
  ({ errorReason, retryButton, onRetry }: SearchFeedbackProps) => {
    const role = errorReason ? "alert" : "status";

    return (
      <div className={styles.feedback}>
        <FeedbackMessage key={role} role={role}>
          {errorReason
            ? errorMessages[errorReason]
            : "Ничего не найдено. Попробуйте другое название."}
        </FeedbackMessage>
        {errorReason && (
          <Button
            className={styles.retryButton}
            ref={retryButton}
            onClick={onRetry}
            aria-disabled={!onRetry}
          >
            Повторить поиск
          </Button>
        )}
      </div>
    );
  },
);
