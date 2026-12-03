import { memo } from "react";

import { Button } from "~/ui-kit/Button/Button";
import { FeedbackMessage } from "~/ui-kit/FeedbackMessage/FeedbackMessage";

import { usePresenter } from "./logic/usePresenter";

import styles from "./LoginForm.module.css";

export interface LoginFormProps {
  onLogin: (email: string, signal: AbortSignal) => Promise<boolean>;
}

export const LoginForm = memo(({ onLogin }: LoginFormProps) => {
  const { email, status, changeEmail, submit } = usePresenter(onLogin);
  const isPending = status === "pending";

  return (
    <form className={styles.form} onSubmit={submit}>
      <label className={styles.label}>
        Email
        <input
          className={styles.input}
          type="email"
          name="email"
          autoComplete="email"
          required
          readOnly={isPending}
          value={email}
          onChange={changeEmail}
        />
      </label>
      {status === "error" && (
        <FeedbackMessage role="alert">
          Не удалось войти. Проверьте email и попробуйте ещё раз.
        </FeedbackMessage>
      )}
      <Button className={styles.submit} type="submit" disabled={isPending}>
        {isPending ? "Входим…" : "Войти"}
      </Button>
    </form>
  );
});
