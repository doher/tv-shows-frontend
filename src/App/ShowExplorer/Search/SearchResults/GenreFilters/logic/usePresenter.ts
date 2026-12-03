import { type MouseEvent, type MouseEventHandler, useCallback } from "react";

import type { GenreFiltersProps } from "../GenreFilters";

interface GenreFiltersPresenter {
  selectGenre?: MouseEventHandler<HTMLButtonElement>;
}

export const usePresenter = ({
  select,
}: GenreFiltersProps["model"]): GenreFiltersPresenter => {
  const selectGenre = useCallback(
    (event: MouseEvent<HTMLButtonElement>): void => {
      const genre = event.currentTarget.getAttribute("value");
      select?.({ genre });
    },
    [select],
  );

  return { selectGenre: select ? selectGenre : undefined };
};
