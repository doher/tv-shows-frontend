import { FeatureFlagsSync } from "./FeatureFlagsSync/FeatureFlagsSync";
import { Login } from "./Login/Login";
import { usePresenter } from "./logic/usePresenter";
import { SessionFeedback } from "./SessionFeedback/SessionFeedback";
import { ShowExplorer } from "./ShowExplorer/ShowExplorer";

import styles from "./App.module.css";

export const App = () => {
  const { page, clearSession, restoreSession } = usePresenter();

  return (
    <main className={styles.root}>
      <FeatureFlagsSync />
      {page === "login" && <Login />}
      {page !== "login" && <SessionFeedback onRetry={restoreSession} />}
      {page === "search" && <ShowExplorer clearSession={clearSession} />}
    </main>
  );
};
