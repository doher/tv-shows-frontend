import { observer } from "mobx-react-lite";

import { Login } from "./Login/Login";
import { usePresenter } from "./logic/usePresenter";
import { SessionFeedback } from "./SessionFeedback/SessionFeedback";
import { ShowExplorer } from "./ShowExplorer/ShowExplorer";

import styles from "./App.module.css";

export const App = observer(() => {
  const { showLogin, searchHref, restore, onLogin, explorer } = usePresenter();

  return (
    <main className={styles.root}>
      {showLogin ? (
        <Login searchHref={searchHref} onLogin={onLogin} />
      ) : (
        <>
          {restore && <SessionFeedback {...restore} />}
          {restore?.status !== "loading" && <ShowExplorer {...explorer} />}
        </>
      )}
    </main>
  );
});
