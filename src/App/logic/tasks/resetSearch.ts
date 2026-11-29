import { runInAction } from "mobx";
import { searchRequests } from "../search/searchRequests";
import { searchStore } from "../stores/searchStore";

export const resetSearch = (query = "") => {
  searchRequests.cancel();
  runInAction(() => {
    searchStore.setQuery(query);
    searchStore.setSearch({ status: "idle" });
  });
};
