import { memo, type ReactNode } from "react";

import type { Show } from "~/libs/http";

import { PageHeader } from "../../components/PageHeader/PageHeader";
import { usePresenter } from "./logic/usePresenter";
import { SearchField } from "./SearchField/SearchField";
import { SearchResults } from "./SearchResults/SearchResults";

import styles from "./Search.module.css";

export interface SearchProps {
  renderShows: (shows: readonly Show[]) => ReactNode;
  children: ReactNode;
}

export const Search = memo(({ renderShows, children }: SearchProps) => {
  const model = usePresenter();

  return (
    <div className={styles.root}>
      <PageHeader actions={children}>
        <SearchField model={model} />
      </PageHeader>
      <SearchResults model={model} renderShows={renderShows} />
    </div>
  );
});
