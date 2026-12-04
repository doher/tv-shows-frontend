import { memo } from "react";

import type { SearchProps } from "../Search";
import type { SearchModel } from "../types";
import { GenreFilters } from "./GenreFilters/GenreFilters";
import { usePresenter } from "./logic/usePresenter";
import { Pagination } from "./Pagination/Pagination";
import { SearchFeedback } from "./SearchFeedback/SearchFeedback";
import { SearchResultsFooter } from "./SearchResultsFooter/SearchResultsFooter";
import { SearchResultsHeader } from "./SearchResultsHeader/SearchResultsHeader";

import styles from "./SearchResults.module.css";

export interface SearchResultsProps {
  model: Pick<
    SearchModel,
    "getDisplayed" | "isBusy" | "retry" | "getSelectHandler"
  >;
  renderShows: SearchProps["renderShows"];
}

export const SearchResults = memo(
  ({ model, renderShows }: SearchResultsProps) => {
    const {
      displayed,
      isBusy,
      select,
      titleId,
      heading,
      retryButton,
      onRetry,
    } = usePresenter(model);

    if (!displayed) {
      return null;
    }

    const matches =
      displayed.status === "success" && displayed.results.resultRange.total > 0
        ? displayed.results
        : null;

    return (
      <section
        className={styles.root}
        aria-labelledby={titleId}
        aria-busy={isBusy}
      >
        <SearchResultsHeader
          titleId={titleId}
          headingRef={heading}
          range={matches?.resultRange}
        />

        {matches ? (
          <>
            <GenreFilters
              select={select}
              genres={matches.genres}
              selectedGenre={matches.selectedGenre}
            />
            {renderShows(matches.shows)}
          </>
        ) : (
          <SearchFeedback
            errorReason={
              displayed.status === "error" ? displayed.errorReason : undefined
            }
            retryButton={retryButton}
            onRetry={onRetry}
          />
        )}

        <SearchResultsFooter>
          {matches && (
            <Pagination
              page={matches.page}
              pageCount={matches.pageCount}
              select={select}
            />
          )}
        </SearchResultsFooter>
      </section>
    );
  },
);
