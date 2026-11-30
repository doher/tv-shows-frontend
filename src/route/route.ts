import { useSyncExternalStore } from "react";

export const routes = {
  search: "#/",
  login: "#/login",
} as const;

type Route = keyof typeof routes;

const subscribeToRoute = (notify: () => void): (() => void) => {
  addEventListener("hashchange", notify);

  return () => removeEventListener("hashchange", notify);
};

const readRoute = (): Route =>
  location.hash === routes.login ? "login" : "search";

export const useRoute = (): Route =>
  useSyncExternalStore(subscribeToRoute, readRoute);

export const replaceRoute = (route: Route): void => {
  location.replace(routes[route]);
};
