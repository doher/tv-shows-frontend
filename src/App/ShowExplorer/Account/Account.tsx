import { memo } from "react";

import type { Session } from "~/libs/http";
import { Button } from "~/ui-kit/Button/Button";
import { FeedbackMessage } from "~/ui-kit/FeedbackMessage/FeedbackMessage";

import { usePresenter } from "./logic/usePresenter";

import styles from "./Account.module.css";

export interface AccountProps {
  session: Session | null;
  onLogout: (token: string) => Promise<boolean>;
}

export const Account = memo(({ session, onLogout }: AccountProps) => {
  const { status, handleLogout, loginLink, loginHref } = usePresenter(
    session?.token,
    onLogout,
  );

  if (!session) {
    return (
      <a className={styles.login} href={loginHref} ref={loginLink}>
        Войти
      </a>
    );
  }

  const isLoggingOut = status === "pending";

  return (
    <div className={styles.root}>
      <span className={styles.email} title={session.email}>
        {session.email}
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
