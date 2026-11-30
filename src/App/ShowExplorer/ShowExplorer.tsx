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
  if (session === null) {
    return (
      <Search>
        <Account account={null} loginHref={loginHref} />
      </Search>
    );
  }

  const { token, account, onSessionExpired } = session;

  return (
    <Favorites key={token} token={token} onSessionExpired={onSessionExpired}>
      {({ favoriteActions, panel }) => (
        <Search favoriteActions={favoriteActions} token={token}>
          <div className={styles.actions}>
            <Account account={account} />
            {panel}
          </div>
        </Search>
      )}
    </Favorites>
  );
};
