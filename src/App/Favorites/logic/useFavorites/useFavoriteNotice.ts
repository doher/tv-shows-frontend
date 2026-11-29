import { useEffect, useRef, useState } from "react";
import type { ToastMessage } from "~/ui-kit/Toast/types";

const TOAST_DURATION_MS = 5000;

export type ShowFavoriteNotice = (
  kind: ToastMessage["kind"],
  message: string,
) => void;

interface FavoriteNotice {
  notice: ToastMessage | null;
  showNotice: ShowFavoriteNotice;
}

export const useFavoriteNotice = (): FavoriteNotice => {
  const [notice, setNotice] = useState<ToastMessage | null>(null);
  const lastNoticeId = useRef(0);

  const showNotice: ShowFavoriteNotice = (kind, message) => {
    lastNoticeId.current += 1;
    setNotice({ id: lastNoticeId.current, kind, message });
  };

  useEffect(() => {
    if (notice === null) {
      return;
    }

    const timer = setTimeout(
      () => setNotice((current) => (current === notice ? null : current)),
      TOAST_DURATION_MS,
    );
    return () => clearTimeout(timer);
  }, [notice]);

  return { notice, showNotice };
};
