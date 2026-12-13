export const featureFlagValues = {
  cardVariant: ["classic", "poster"],
} as const satisfies Record<string, readonly [string, ...string[]]>;

type Values = typeof featureFlagValues;

export type FeatureFlags = {
  readonly [Key in keyof Values]: Values[Key][number];
};
