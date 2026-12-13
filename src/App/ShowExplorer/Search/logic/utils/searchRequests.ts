const DEBOUNCE_MS = 350;

export class SearchRequests {
  private debounceTimer?: ReturnType<typeof setTimeout>;
  private active?: AbortController;

  schedule(search: () => void): void {
    this.cancel();
    this.debounceTimer = setTimeout(search, DEBOUNCE_MS);
  }

  start(): AbortSignal {
    this.cancel();
    this.active = new AbortController();

    return this.active.signal;
  }

  cancel(): void {
    clearTimeout(this.debounceTimer);
    this.active?.abort();
    this.active = undefined;
  }
}
