import { Button } from "~/ui-kit/Button/Button";
import { FeedbackMessage } from "~/ui-kit/FeedbackMessage/FeedbackMessage";
import styles from "./Account.module.css";
import { usePresenter } from "./logic/usePresenter";

export type AccountProps =
  | { account: null; loginHref: string }
  | {
      account: { email: string; onLogout: () => Promise<boolean> };
      loginHref?: never;
    };

export const Account = ({ account, loginHref }: AccountProps) => {
  const { status, handleLogout } = usePresenter(account?.onLogout);

  if (account === null) {
    return (
      <a className={styles.login} href={loginHref}>
        Войти
      </a>
    );
  }

  const { email } = account;

  return (
    <div className={styles.root}>
      <span className={styles.email} title={email}>
        {email}
      </span>
      <Button
        className="kadr-button-compact"
        onClick={handleLogout}
        disabled={status === "pending"}
      >
        {status === "pending" ? "Выходим…" : "Выйти"}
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
