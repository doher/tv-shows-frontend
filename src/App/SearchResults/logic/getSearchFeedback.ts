import type { Ref } from "react";
import type { CompletedSearch } from "~/App/types/search";
import type { SearchFeedbackProps } from "../SearchFeedback/SearchFeedback";

export const getSearchFeedback = (
  search: CompletedSearch | null,
  retryButton: Ref<HTMLButtonElement>,
  onRetry?: () => void,
): SearchFeedbackProps | null => {
  if (search?.status === "error") {
    const message =
      search.errorReason === "rateLimited"
        ? "Слишком много запросов. Попробуйте через несколько секунд."
        : "Не удалось загрузить сериалы. Попробуйте ещё раз.";

    return { kind: "error", message, retryButton, onRetry };
  }

  const hasEmptyResults =
    search?.status === "success" && search.results.resultRange.total === 0;

  if (hasEmptyResults) {
    return {
      kind: "status",
      message: "Ничего не найдено. Попробуйте другое название.",
    };
  }

  return null;
};
