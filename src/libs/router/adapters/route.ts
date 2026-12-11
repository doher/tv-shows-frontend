import { useLocationProperty } from "wouter/use-browser-location";

import { readHash, replaceHash } from "../core/hashLocation";

export const routes = {
  search: "#/",
  login: "#/login",
} as const;

export type Route = keyof typeof routes;

const readRoute = (): Route =>
  readHash() === routes.login ? "login" : "search";

export const useRoute = (): Route => useLocationProperty(readRoute);

export const replaceRoute = (route: Route): void => {
  replaceHash(routes[route]);
};
