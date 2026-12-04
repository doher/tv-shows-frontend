import { memo } from "react";

import type { SearchModel } from "../types";
import { ClearSearchButton } from "./ClearSearchButton/ClearSearchButton";
import { usePresenter } from "./logic/usePresenter";
import { SearchIcon } from "./SearchIcon/SearchIcon";

import styles from "./SearchField.module.css";

export interface SearchFieldProps {
  model: Pick<SearchModel, "getQuery" | "isBusy" | "changeQuery">;
}

export const SearchField = memo(({ model }: SearchFieldProps) => {
  const { query, isBusy, inputId, inputRef, changeQuery, clearQuery } =
    usePresenter(model);

  return (
    <>
      <h1 className={styles.title}>
        <label htmlFor={inputId}>Поиск сериалов</label>
      </h1>
      <search className={styles.search} aria-busy={isBusy}>
        <SearchIcon />
        <input
          className={styles.input}
          id={inputId}
          ref={inputRef}
          type="search"
          value={query}
          onChange={changeQuery}
          placeholder="Введите название сериала"
          autoComplete="off"
          spellCheck={false}
        />
        {query.length > 0 && <ClearSearchButton onClick={clearQuery} />}
      </search>
    </>
  );
});
