import {
  readSessionItem,
  removeSessionItem,
  writeSessionItem,
} from "../core/sessionStorage";

const TOKEN_KEY = "tv-shows.session-token";

export const readSessionToken = (): string | null => readSessionItem(TOKEN_KEY);

export const writeSessionToken = (token: string | null): void => {
  if (token === null) {
    removeSessionItem(TOKEN_KEY);

    return;
  }

  writeSessionItem(TOKEN_KEY, token);
};
