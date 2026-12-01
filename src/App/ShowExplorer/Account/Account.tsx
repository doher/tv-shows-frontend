import { Button } from "~/ui-kit/Button/Button";
import { FeedbackMessage } from "~/ui-kit/FeedbackMessage/FeedbackMessage";

import { usePresenter } from "./logic/usePresenter";

import styles from "./Account.module.css";

export type AccountProps =
  | { account: null; loginHref: string }
  | {
      account: { email: string; onLogout: () => Promise<boolean> };
      loginHref?: never;
    };

export const Account = ({ account, loginHref }: AccountProps) => {
  const { status, handleLogout, loginLink } = usePresenter(account?.onLogout);

  if (account === null) {
    return (
      <a className={styles.login} href={loginHref} ref={loginLink}>
        Войти
      </a>
    );
  }

  const { email } = account;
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
};
