import {
  type ChangeEvent,
  type RefObject,
  useCallback,
  useId,
  useRef,
} from "react";

interface SearchFieldPresenter {
  inputId: string;
  inputRef: RefObject<HTMLInputElement | null>;
  changeQuery: (event: ChangeEvent<HTMLInputElement>) => void;
  clearQuery: () => void;
}

export const usePresenter = (
  onQueryChange: (value: string) => void,
): SearchFieldPresenter => {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  const changeQuery = useCallback(
    (event: ChangeEvent<HTMLInputElement>): void => {
      onQueryChange(event.currentTarget.value);
    },
    [onQueryChange],
  );

  const clearQuery = useCallback((): void => {
    inputRef.current?.focus();
    onQueryChange("");
  }, [onQueryChange]);

  return {
    inputId,
    inputRef,
    changeQuery,
    clearQuery,
  };
};
