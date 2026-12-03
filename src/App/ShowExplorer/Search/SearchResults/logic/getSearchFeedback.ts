import type { SearchOutcome } from "~/api/types";

import type { SearchFeedbackProps } from "../SearchFeedback/SearchFeedback";

export const getSearchFeedback = (
  search: SearchOutcome,
): Pick<SearchFeedbackProps, "role" | "message"> | null => {
  if (search.status === "error") {
    const message =
      search.errorReason === "rateLimited"
        ? "Слишком много запросов. Попробуйте через несколько секунд."
        : "Не удалось загрузить сериалы. Попробуйте ещё раз.";

    return { role: "alert", message };
  }

  if (search.results.resultRange.total === 0) {
    return {
      role: "status",
      message: "Ничего не найдено. Попробуйте другое название.",
    };
  }

  return null;
};
