import { type RefCallback, type RefObject, useCallback, useRef } from "react";

interface RemovedCardFocus {
  closeButton: RefObject<HTMLButtonElement | null>;
  cardRef: RefCallback<HTMLLIElement>;
}

export const useRemovedCardFocus = (): RemovedCardFocus => {
  const closeButton = useRef<HTMLButtonElement>(null);
  const cardRef = useCallback((card: HTMLLIElement | null) => {
    if (!card) {
      return;
    }

    return () => {
      if (card.contains(document.activeElement)) {
        closeButton.current?.focus();
      }
    };
  }, []);

  return { closeButton, cardRef };
};
