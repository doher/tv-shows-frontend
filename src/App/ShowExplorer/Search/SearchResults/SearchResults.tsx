import { observer } from "mobx-react-lite";
import type { ReactNode } from "react";

import { Button } from "~/ui-kit/Button/Button";

import type { SearchProps } from "../Search";
import type { SearchModel } from "../types";
import { GenreFilters } from "./GenreFilters/GenreFilters";
import { usePresenter } from "./logic/usePresenter";
import { SearchFeedback } from "./SearchFeedback/SearchFeedback";
import { SearchResultsFooter } from "./SearchResultsFooter/SearchResultsFooter";
import { SearchResultsHeader } from "./SearchResultsHeader/SearchResultsHeader";

import styles from "./SearchResults.module.css";

export interface SearchResultsProps {
  model: Pick<
    SearchModel,
    "displayed" | "status" | "isBusy" | "retry" | "select"
  >;
  renderShows: SearchProps["renderShows"];
  pagination: ReactNode;
}

export const SearchResults = observer(
  ({ model, renderShows, pagination }: SearchResultsProps) => {
    const presentation = usePresenter(model);

    if (!presentation) {
      return null;
    }

    const {
      titleId,
      rangeLabel,
      heading,
      feedback,
      matches,
      isBusy,
      retryButton,
      onRetry,
    } = presentation;

    return (
      <section
        className={styles.root}
        aria-labelledby={titleId}
        aria-busy={isBusy}
      >
        <SearchResultsHeader
          titleId={titleId}
          headingRef={heading}
          rangeLabel={rangeLabel}
        />

        {feedback && (
          <SearchFeedback {...feedback}>
            {feedback.role === "alert" && (
              <Button
                className={styles.retryButton}
                ref={retryButton}
                onClick={onRetry}
                aria-disabled={!onRetry}
              >
                Повторить поиск
              </Button>
            )}
          </SearchFeedback>
        )}

        {matches && (
          <>
            <GenreFilters
              model={model}
              genres={matches.genres}
              selectedGenre={matches.selectedGenre}
            />
            {renderShows(matches.shows)}
          </>
        )}

        <SearchResultsFooter>{pagination}</SearchResultsFooter>
      </section>
    );
  },
);
