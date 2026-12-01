import { observer } from "mobx-react-lite";

import { Login } from "./Login/Login";
import { usePresenter } from "./logic/usePresenter";
import { SessionFeedback } from "./SessionFeedback/SessionFeedback";
import { ShowExplorer } from "./ShowExplorer/ShowExplorer";

import styles from "./App.module.css";

export const App = observer(() => {
  const { restore, login, explorer } = usePresenter();
  const isRestoring = restore.status === "loading";
  const showSessionFeedback = isRestoring || explorer.session === null;

  return (
    <main className={styles.root}>
      {login ? (
        <Login {...login} />
      ) : (
        <>
          {showSessionFeedback && <SessionFeedback {...restore} />}
          {!isRestoring && <ShowExplorer {...explorer} />}
        </>
      )}
    </main>
  );
});
