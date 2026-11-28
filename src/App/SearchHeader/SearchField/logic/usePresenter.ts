import { type ChangeEvent, type RefObject, useId, useRef } from "react";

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

  const changeQuery = (event: ChangeEvent<HTMLInputElement>) => {
    onQueryChange(event.currentTarget.value);
  };

  const clearQuery = () => {
    inputRef.current?.focus();
    onQueryChange("");
  };

  return {
    inputId,
    inputRef,
    changeQuery,
    clearQuery,
  };
};
