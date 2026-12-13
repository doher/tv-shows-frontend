import { type FeatureFlags, parseFeatureFlags } from "~/libs/featureFlags";

import { requestJson } from "../../core/requestJson";
import { apiBaseUrl } from "../apiBaseUrl";

export const getFeatureFlags = async (
  signal: AbortSignal,
): Promise<FeatureFlags | null> => {
  const response = await requestJson<Record<string, unknown>>(
    `${apiBaseUrl}/feature-flags`,
    { signal },
  );

  if (!response.ok) {
    return null;
  }

  const { data } = response;
  if (typeof data !== "object" || Array.isArray(data)) {
    return null;
  }

  return parseFeatureFlags(data);
};
