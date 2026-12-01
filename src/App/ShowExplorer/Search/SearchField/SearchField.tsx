import { ClearSearchButton } from "./ClearSearchButton/ClearSearchButton";
import { usePresenter } from "./logic/usePresenter";
import { SearchIcon } from "./SearchIcon/SearchIcon";

import styles from "./SearchField.module.css";

export interface SearchFieldProps {
  query: string;
  isBusy: boolean;
  onQueryChange: (value: string) => void;
}

export const SearchField = ({
  query,
  isBusy,
  onQueryChange,
}: SearchFieldProps) => {
  const { inputId, inputRef, changeQuery, clearQuery } =
    usePresenter(onQueryChange);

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
};
