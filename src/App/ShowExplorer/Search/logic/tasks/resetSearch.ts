import { runInAction } from "mobx";

import { searchRequests } from "../searchRequests";
import { searchStore } from "../stores/searchStore";

export const resetSearch = (query = ""): void => {
  searchRequests.cancel();
  runInAction(() => {
    searchStore.setQuery(query);
    searchStore.setSearch({ status: "idle" });
  });
};
