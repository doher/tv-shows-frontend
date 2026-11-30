const TOKEN_KEY = "tv-shows.session-token";

export const readSessionToken = (): string | null => {
  try {
    return sessionStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
};

export const writeSessionToken = (token: string | null): void => {
  try {
    if (token === null) {
      sessionStorage.removeItem(TOKEN_KEY);

      return;
    }

    sessionStorage.setItem(TOKEN_KEY, token);
  } catch {
    // Если хранилище вкладки недоступно, сессия продолжает работать в памяти.
  }
};
