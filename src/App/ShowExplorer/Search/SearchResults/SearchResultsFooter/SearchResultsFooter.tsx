import { memo, type ReactNode } from "react";

import styles from "./SearchResultsFooter.module.css";

interface SearchResultsFooterProps {
  children: ReactNode;
}

export const SearchResultsFooter = memo(
  ({ children }: SearchResultsFooterProps) => (
    <footer className={styles.footer}>
      {children}
      <a href="https://www.tvmaze.com/" target="_blank" rel="noreferrer">
        Данные TVmaze <span aria-hidden="true">↗</span>
      </a>
    </footer>
  ),
);
