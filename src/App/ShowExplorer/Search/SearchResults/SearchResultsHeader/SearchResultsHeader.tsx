import { memo, type Ref } from "react";

import styles from "./SearchResultsHeader.module.css";

interface SearchResultsHeaderProps {
  titleId: string;
  headingRef: Ref<HTMLHeadingElement>;
  rangeLabel: string | null;
}

export const SearchResultsHeader = memo(
  ({ titleId, headingRef, rangeLabel }: SearchResultsHeaderProps) => (
    <div className={styles.heading}>
      <h2 id={titleId} ref={headingRef} tabIndex={-1}>
        Результаты
      </h2>
      <p className={styles.count} role="status">
        {rangeLabel}
      </p>
    </div>
  ),
);
