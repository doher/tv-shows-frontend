export const shouldRestoreFocus = (arrow: HTMLButtonElement) => {
  const { activeElement, body } = arrow.ownerDocument;

  return arrow.disabled && (activeElement === arrow || activeElement === body);
};
