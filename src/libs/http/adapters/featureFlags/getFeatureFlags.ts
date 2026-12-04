import { requestJson } from "../../core/requestJson";
import { apiBaseUrl } from "../apiBaseUrl";
import type { FeatureFlags } from "../types";

export const getFeatureFlags = async (
  signal: AbortSignal,
): Promise<FeatureFlags | null> => {
  const response = await requestJson<{ showCardsV2?: unknown }>(
    `${apiBaseUrl}/feature-flags`,
    { signal },
  );
  if (!response.ok || typeof response.data.showCardsV2 !== "boolean") {
    return null;
  }

  return { showCardsV2: response.data.showCardsV2 };
};
