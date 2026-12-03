import { type RefCallback, type RefObject, useCallback } from "react";

interface RemovedCardFocus {
  cardRef: RefCallback<HTMLLIElement>;
}

export const useRemovedCardFocus = (
  closeButton: RefObject<HTMLButtonElement | null>,
): RemovedCardFocus => {
  const cardRef = useCallback(
    (card: HTMLLIElement | null) => {
      if (!card) {
        return;
      }

      return () => {
        if (card.contains(document.activeElement)) {
          closeButton.current?.focus();
        }
      };
    },
    [closeButton],
  );

  return { cardRef };
};
