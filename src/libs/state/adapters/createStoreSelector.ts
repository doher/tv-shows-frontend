export const createStoreSelector = <Value, Selected>(
  read: () => Value,
  select: (value: Value) => Selected,
  isEqual: (previous: Value, next: Value) => boolean = Object.is,
): (() => Selected) => {
  let previous: { value: Value; selected: Selected } | undefined;

  return () => {
    const value = read();

    if (!previous || !isEqual(previous.value, value)) {
      previous = { value, selected: select(value) };
    }

    return previous.selected;
  };
};
