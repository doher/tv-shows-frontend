import { pollForUpdates } from "../core/pollForUpdates";

const POLL_INTERVAL_MS = 3_000;

export type SubscribeToFeatureFlags<TFlags> = (
  onFlags: (flags: TFlags) => void,
) => () => void;

export const createFeatureFlagsSubscription =
  <TFlags>(
    readFlags: (signal: AbortSignal) => Promise<TFlags | null>,
  ): SubscribeToFeatureFlags<TFlags> =>
  (onFlags) =>
    pollForUpdates(readFlags, onFlags, POLL_INTERVAL_MS);
