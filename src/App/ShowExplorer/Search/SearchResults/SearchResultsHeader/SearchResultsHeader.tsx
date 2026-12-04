import { memo, type Ref } from "react";

import type { ResultRange } from "~/libs/http";

import styles from "./SearchResultsHeader.module.css";

interface SearchResultsHeaderProps {
  titleId: string;
  headingRef: Ref<HTMLHeadingElement>;
  range?: ResultRange;
}

export const SearchResultsHeader = memo(
  ({ titleId, headingRef, range }: SearchResultsHeaderProps) => (
    <div className={styles.heading}>
      <h2 id={titleId} ref={headingRef} tabIndex={-1}>
        Результаты
      </h2>
      <p className={styles.count} role="status">
        {range && `${range.first}–${range.last} из ${range.total}`}
      </p>
    </div>
  ),
);
