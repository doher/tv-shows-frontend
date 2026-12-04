import { configure } from "mobx";

export const configureState = (): void => {
  configure({ enforceActions: "always" });
};
