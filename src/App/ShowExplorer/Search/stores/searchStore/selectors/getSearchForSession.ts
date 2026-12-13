import type { CompletedSearch } from "~/ShowExplorer/Search/types";

export const getSearchForSession = (
  completed: CompletedSearch | null,
  token: string | undefined,
): CompletedSearch | null => {
  if (!completed || completed.token === token) {
    return completed;
  }

  if (completed.status === "error") {
    return { ...completed, token };
  }

  const shows = completed.results.shows.map((show) =>
    show.isFavorite ? { ...show, isFavorite: false } : show,
  );

  return { ...completed, token, results: { ...completed.results, shows } };
};
