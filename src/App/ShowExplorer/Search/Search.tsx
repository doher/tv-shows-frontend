import { memo, type ReactNode } from "react";

import type { Show } from "~/api/types";

import { PageHeader } from "../../components/PageHeader/PageHeader";
import { usePresenter } from "./logic/usePresenter";
import { Pagination } from "./Pagination/Pagination";
import { SearchField } from "./SearchField/SearchField";
import { SearchResults } from "./SearchResults/SearchResults";

import styles from "./Search.module.css";

export interface SearchProps {
  token?: string;
  renderShows: (shows: readonly Show[]) => ReactNode;
  children: ReactNode;
}

export const Search = memo(({ token, renderShows, children }: SearchProps) => {
  const model = usePresenter(token);

  return (
    <div className={styles.root}>
      <PageHeader actions={children}>
        <SearchField model={model} />
      </PageHeader>
      <SearchResults
        model={model}
        renderShows={renderShows}
        pagination={<Pagination model={model} />}
      />
    </div>
  );
});
