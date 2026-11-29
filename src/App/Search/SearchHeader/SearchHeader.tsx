import type { ReactNode } from "react";
import { Brand } from "./Brand/Brand";
import { Horizon } from "./Horizon/Horizon";
import { SearchField, type SearchFieldProps } from "./SearchField/SearchField";
import styles from "./SearchHeader.module.css";

export interface SearchHeaderProps {
  children: ReactNode;
  searchField: SearchFieldProps;
}

export const SearchHeader = ({ children, searchField }: SearchHeaderProps) => {
  const { query, isBusy, onQueryChange } = searchField;

  return (
    <header className={styles.hero}>
      <Horizon />
      <div className={styles.toolbar}>
        <Brand />
        {children}
      </div>
      <SearchField
        isBusy={isBusy}
        query={query}
        onQueryChange={onQueryChange}
      />
    </header>
  );
};
