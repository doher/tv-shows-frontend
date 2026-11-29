import styles from "./App.module.css";
import { Favorites } from "./Favorites/Favorites";
import { Search } from "./Search/Search";

export const App = () => (
  <main className={styles.root}>
    <Favorites>
      {({ favoriteActions, panel }) => (
        <Search favoriteActions={favoriteActions}>{panel}</Search>
      )}
    </Favorites>
  </main>
);
