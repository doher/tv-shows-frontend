import type { FavoriteActions } from "~/App/types/favorites";
import type { SearchState } from "~/App/types/search";
import type { SearchOutcome } from "~/api/types";
import { ShowGrid } from "../components/ShowGrid/ShowGrid";
import { GenreFilters } from "./GenreFilters/GenreFilters";
import { usePresenter } from "./logic/usePresenter";
import { Pagination } from "./Pagination/Pagination";
import { SearchFeedback } from "./SearchFeedback/SearchFeedback";
import styles from "./SearchResults.module.css";
import { SearchResultsFooter } from "./SearchResultsFooter/SearchResultsFooter";
import { SearchResultsHeader } from "./SearchResultsHeader/SearchResultsHeader";

const RESULTS_TITLE_ID = "results-title";

export interface SearchResultsProps {
  displayed: SearchOutcome | null;
  requestStatus: SearchState["status"];
  isBusy: boolean;
  onRetry: () => void;
  onSelectGenre?: (genre: string | null) => void;
  onSelectPage?: (page: number) => void;
  favoriteActions: FavoriteActions;
}

export const SearchResults = ({
  favoriteActions,
  onSelectGenre,
  ...search
}: SearchResultsProps) => {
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
          <ShowGrid
            label="Найденные сериалы"
            shows={matches.shows}
            favoriteActions={favoriteActions}
          />
        </>
      )}

      <SearchResultsFooter>
        {pagination && <Pagination {...pagination} />}
      </SearchResultsFooter>
    </section>
  );
};
