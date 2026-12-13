import { memo } from "react";

import { usePresenter } from "./logic/usePresenter";

export const FeatureFlagsSync = memo((): null => {
  usePresenter();

  return null;
});
