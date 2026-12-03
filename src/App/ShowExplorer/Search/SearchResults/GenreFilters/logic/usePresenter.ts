import { type MouseEvent, type MouseEventHandler, useCallback } from "react";

import type { GenreFiltersProps } from "../GenreFilters";

interface GenreFiltersPresenter {
  selectGenre?: MouseEventHandler<HTMLButtonElement>;
}

export const usePresenter = (
  onSelectGenre: GenreFiltersProps["onSelectGenre"],
): GenreFiltersPresenter => {
  const selectGenre = useCallback(
    (event: MouseEvent<HTMLButtonElement>): void => {
      onSelectGenre?.(event.currentTarget.getAttribute("value"));
    },
    [onSelectGenre],
  );

  return { selectGenre: onSelectGenre ? selectGenre : undefined };
};
