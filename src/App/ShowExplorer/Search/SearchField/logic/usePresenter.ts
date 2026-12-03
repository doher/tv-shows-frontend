import {
  type ChangeEvent,
  type RefObject,
  useCallback,
  useId,
  useRef,
} from "react";

import type { SearchFieldProps } from "../SearchField";

interface SearchFieldPresenter {
  inputId: string;
  inputRef: RefObject<HTMLInputElement | null>;
  changeQuery: (event: ChangeEvent<HTMLInputElement>) => void;
  clearQuery: () => void;
}

export const usePresenter = (
  setQuery: SearchFieldProps["model"]["changeQuery"],
): SearchFieldPresenter => {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  const changeQuery = useCallback(
    (event: ChangeEvent<HTMLInputElement>): void => {
      setQuery(event.currentTarget.value);
    },
    [setQuery],
  );

  const clearQuery = useCallback((): void => {
    inputRef.current?.focus();
    setQuery("");
  }, [setQuery]);

  return { inputId, inputRef, changeQuery, clearQuery };
};
