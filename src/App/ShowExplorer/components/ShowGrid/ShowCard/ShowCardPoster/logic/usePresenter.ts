import { useState } from "react";

interface ShowCardPosterPresenter {
  poster: string | undefined;
  handlePosterError: () => void;
}

export const usePresenter = (
  posterUrl: string | undefined,
): ShowCardPosterPresenter => {
  const [failedPosterUrl, setFailedPosterUrl] = useState<string>();

  const handlePosterError = () => {
    setFailedPosterUrl(posterUrl);
  };

  return {
    poster: posterUrl === failedPosterUrl ? undefined : posterUrl,
    handlePosterError,
  };
};
