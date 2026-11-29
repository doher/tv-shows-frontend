import type { Ref } from "react";
import type { SearchOutcome } from "~/App/types/search";
import type { SearchFeedbackProps } from "../SearchFeedback/SearchFeedback";

export const getSearchFeedback = (
  search: SearchOutcome,
  retryButton: Ref<HTMLButtonElement>,
  onRetry?: () => void,
): SearchFeedbackProps | null => {
  if (search.status === "error") {
    const message =
      search.errorReason === "rateLimited"
        ? "Слишком много запросов. Попробуйте через несколько секунд."
        : "Не удалось загрузить сериалы. Попробуйте ещё раз.";

    return { kind: "error", message, retryButton, onRetry };
  }

  if (search.results.resultRange.total === 0) {
    return {
      kind: "status",
      message: "Ничего не найдено. Попробуйте другое название.",
    };
  }

  return null;
};
