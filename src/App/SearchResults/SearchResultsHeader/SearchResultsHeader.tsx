import type { Ref } from "react";
import type { ResultRange } from "~/App/types/search";
import styles from "./SearchResultsHeader.module.css";

interface SearchResultsHeaderProps {
  titleId: string;
  headingRef: Ref<HTMLHeadingElement>;
  range: ResultRange | null;
}

export const SearchResultsHeader = ({
  titleId,
  headingRef,
  range,
}: SearchResultsHeaderProps) => (
  <div className={styles.heading}>
    <h2 id={titleId} ref={headingRef} tabIndex={-1}>
      Результаты
    </h2>
    <p className={styles.count} role="status">
      {range ? `${range.first}–${range.last} из ${range.total}` : null}
    </p>
  </div>
);
