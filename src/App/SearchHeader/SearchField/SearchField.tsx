import { observer } from "mobx-react-lite";
import { ClearSearchButton } from "./ClearSearchButton/ClearSearchButton";
import { usePresenter } from "./logic/usePresenter";
import styles from "./SearchField.module.css";
import { SearchIcon } from "./SearchIcon/SearchIcon";

export const SearchField = observer(() => {
  const { query, inputId, inputRef, isBusy, changeQuery, clearQuery } =
    usePresenter();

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
