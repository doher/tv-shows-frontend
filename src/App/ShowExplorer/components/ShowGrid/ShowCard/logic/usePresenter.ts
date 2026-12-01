import type { Show } from "~/api/types";

import { formatShowMetadata } from "./formatShowMetadata";

interface ShowCardPresenter {
  metadata: string;
}

export const usePresenter = (
  show: Pick<Show, "premiered" | "genres">,
): ShowCardPresenter => ({ metadata: formatShowMetadata(show) });
