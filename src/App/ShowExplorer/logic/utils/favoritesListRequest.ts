export class FavoritesListRequest {
  private active: AbortController | null = null;

  startIfIdle(): AbortSignal | null {
    if (this.active !== null) {
      return null;
    }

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

  cancel(): boolean {
    const controller = this.active;
    if (controller === null) {
      return false;
    }

    this.active = null;
    controller.abort();

    return true;
  }
}
