import {
  makeAutoObservable,
  observableRef,
  observableStruct,
  reaction,
} from "mobx";

export type StoreComparison = "structural" | "reference";

export const observeStore = <T extends object>(
  store: T,
  comparison: StoreComparison,
): T => {
  const annotation =
    comparison === "reference" ? observableRef : observableStruct;
  const annotations = Object.fromEntries(
    Object.keys(store).map((field) => [field, annotation] as const),
  );
  makeAutoObservable<object, string>(store, annotations);

  return store;
};

export const subscribeToValue = <T>(
  read: () => T,
  onChange: (value: T) => void,
  fireImmediately = false,
): (() => void) => reaction(read, onChange, { fireImmediately });
