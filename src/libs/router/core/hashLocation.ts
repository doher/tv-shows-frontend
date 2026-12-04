import { navigate } from "wouter/use-browser-location";

export const readHash = (): string => location.hash;

export const replaceHash = (hash: `#${string}`): void => {
  navigate(hash, { replace: true });
};
