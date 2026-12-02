export class FavoritesListRequest {
  private active: AbortController | null = null;

  get pending(): boolean {
    return this.active !== null;
  }

  start(): AbortSignal {
    this.active?.abort();
    this.active = new AbortController();

    return this.active.signal;
  }

  finish(signal: AbortSignal): boolean {
    if (this.active?.signal !== signal) {
      return false;
    }

    this.active = null;

    return true;
  }

  cancel(): void {
    this.active?.abort();
    this.active = null;
  }
}
