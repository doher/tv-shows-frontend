import { type FeatureFlags, featureFlagValues } from "./featureFlagValues";

export const parseFeatureFlags = (
  data: Readonly<Record<string, unknown>>,
): FeatureFlags => {
  const entries = Object.entries(featureFlagValues).map(([key, variants]) => {
    const value = variants.find((variant) => variant === data[key]);

    return [key, value ?? variants[0]];
  });

  return Object.fromEntries(entries) as FeatureFlags;
};

export const DEFAULT_FEATURE_FLAGS = parseFeatureFlags({});
