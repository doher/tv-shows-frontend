import { memo } from "react";

import { Button } from "~/ui-kit/Button/Button";
import { FeedbackMessage } from "~/ui-kit/FeedbackMessage/FeedbackMessage";

import type { ClearSession } from "../types";
import { usePresenter } from "./logic/usePresenter";

import styles from "./Account.module.css";

interface AccountProps {
  clearSession: ClearSession;
}

export const Account = memo(({ clearSession }: AccountProps) => {
  const { email, status, handleLogout, loginLink, loginHref } =
    usePresenter(clearSession);

  if (email === undefined) {
    return (
      <a className={styles.login} href={loginHref} ref={loginLink}>
        Войти
      </a>
    );
  }

  const isLoggingOut = status === "pending";

  return (
    <div className={styles.root}>
      <span className={styles.email} title={email}>
        {email}
      </span>
      <Button
        className={styles.logout}
        onClick={handleLogout}
        disabled={isLoggingOut}
        aria-busy={isLoggingOut}
      >
        Выйти
      </Button>
      {status === "error" && (
        <div className={styles.error}>
          <FeedbackMessage role="alert">
            Не удалось выйти. Попробуйте ещё раз.
          </FeedbackMessage>
        </div>
      )}
    </div>
  );
});
