export const pollForUpdates = <T>(
  read: (signal: AbortSignal) => Promise<T | null>,
  onUpdate: (value: T) => void,
  intervalMs: number,
): (() => void) => {
  const controller = new AbortController();
  const { signal } = controller;
  let timer: ReturnType<typeof setTimeout>;

  const poll = async (): Promise<void> => {
    const value = await read(signal);

    if (signal.aborted) {
      return;
    }

    timer = setTimeout(poll, intervalMs);

    if (value !== null) {
      onUpdate(value);
    }
  };

  void poll();

  return () => {
    controller.abort();
    clearTimeout(timer);
  };
};
