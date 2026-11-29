import type { CompletedSearch, SuccessfulSearch } from "~/App/types/search";

export const getSelectableResults = (
  displayed: CompletedSearch | null,
  query: string,
): SuccessfulSearch | null => {
  if (displayed?.status !== "success") {
    return null;
  }

  return displayed.request.query === query.trim() ? displayed : null;
};
