import { memo, type ReactNode } from "react";

import type { SearchOutcome, Show } from "~/api/types";

import type { SearchState } from "../types";
import { GenreFilters } from "./GenreFilters/GenreFilters";
import { usePresenter } from "./logic/usePresenter";
import { Pagination } from "./Pagination/Pagination";
import { SearchFeedback } from "./SearchFeedback/SearchFeedback";
import { SearchResultsFooter } from "./SearchResultsFooter/SearchResultsFooter";
import { SearchResultsHeader } from "./SearchResultsHeader/SearchResultsHeader";

import styles from "./SearchResults.module.css";

const RESULTS_TITLE_ID = "results-title";

export interface SearchResultsProps {
  renderShows: (shows: readonly Show[]) => ReactNode;
  displayed: SearchOutcome | null;
  requestStatus: SearchState["status"];
  isBusy: boolean;
  onRetry: () => void;
  onSelectGenre?: (genre: string | null) => void;
  onSelectPage?: (page: number) => void;
}

export const SearchResults = memo(
  ({ renderShows, onSelectGenre, ...search }: SearchResultsProps) => {
    const presentation = usePresenter(search);

    if (!presentation) {
      return null;
    }

    const { heading, feedback, matches, pagination } = presentation;

    return (
      <section
        className={styles.root}
        aria-labelledby={RESULTS_TITLE_ID}
        aria-busy={search.isBusy}
      >
        <SearchResultsHeader
          titleId={RESULTS_TITLE_ID}
          headingRef={heading}
          range={matches?.resultRange ?? null}
        />

        {feedback !== null && <SearchFeedback {...feedback} />}

        {matches && (
          <>
            <GenreFilters
              genres={matches.genres}
              selectedGenre={matches.selectedGenre}
              onSelectGenre={onSelectGenre}
            />
            {renderShows(matches.shows)}
          </>
        )}

        <SearchResultsFooter>
          {pagination && <Pagination {...pagination} />}
        </SearchResultsFooter>
      </section>
    );
  },
);
