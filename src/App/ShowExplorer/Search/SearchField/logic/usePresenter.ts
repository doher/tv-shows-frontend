import {
  type ChangeEvent,
  type RefObject,
  useCallback,
  useId,
  useRef,
} from "react";

import type { SearchFieldProps } from "../SearchField";

interface SearchFieldPresenter {
  query: string;
  isBusy: boolean;
  inputId: string;
  inputRef: RefObject<HTMLInputElement | null>;
  changeQuery: (event: ChangeEvent<HTMLInputElement>) => void;
  clearQuery: () => void;
}

export const usePresenter = ({
  query,
  isBusy,
  changeQuery: setQuery,
}: SearchFieldProps["model"]): SearchFieldPresenter => {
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

  return {
    query,
    isBusy,
    inputId,
    inputRef,
    changeQuery,
    clearQuery,
  };
};
