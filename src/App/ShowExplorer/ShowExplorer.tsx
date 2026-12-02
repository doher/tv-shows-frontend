import type { ReactElement } from "react";

import { Account, type AccountProps } from "./Account/Account";
import { ShowGrid, type ShowGridProps } from "./components/ShowGrid/ShowGrid";
import { Favorites } from "./Favorites/Favorites";
import { usePresenter } from "./logic/usePresenter";
import { Search } from "./Search/Search";

import styles from "./ShowExplorer.module.css";

export interface ShowExplorerProps {
  loginHref: string;
  session: {
    token: string;
    account: NonNullable<AccountProps["account"]>;
    onSessionExpired: () => void;
  } | null;
}

const renderSearchGrid = (props: ShowGridProps): ReactElement => (
  <ShowGrid {...props} />
);

export const ShowExplorer = ({ loginHref, session }: ShowExplorerProps) => {
  const { favorites, renderShows } = usePresenter(session, renderSearchGrid);
  const account: AccountProps = session
    ? { account: session.account }
    : { account: null, loginHref };

  return (
    <Search token={session?.token} renderShows={renderShows}>
      <div className={styles.actions}>
        <Account {...account} />
        {favorites && <Favorites key={session?.token} model={favorites} />}
      </div>
    </Search>
  );
};
