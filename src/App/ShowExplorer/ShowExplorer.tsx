import { Account, type AccountProps } from "./Account/Account";
import { Favorites } from "./Favorites/Favorites";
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

export const ShowExplorer = ({ loginHref, session }: ShowExplorerProps) => {
  const account: AccountProps = session
    ? { account: session.account }
    : { account: null, loginHref };

  return (
    <Favorites session={session}>
      {({ favoriteActions, panel }) => (
        <Search favoriteActions={favoriteActions} token={session?.token}>
          <div className={styles.actions}>
            <Account {...account} />
            {panel}
          </div>
        </Search>
      )}
    </Favorites>
  );
};
