import { memo } from "react";

import { Button } from "~/ui-kit/Button/Button";
import { FeedbackMessage } from "~/ui-kit/FeedbackMessage/FeedbackMessage";

import { usePresenter } from "./logic/usePresenter";

import styles from "./LoginForm.module.css";

export const LoginForm = memo(() => {
  const { email, isPending, hasLoginError, changeEmail, submit } =
    usePresenter();

  return (
    <form className={styles.form} onSubmit={submit}>
      <label className={styles.label}>
        Email
        <input
          className={styles.input}
          type="email"
          name="email"
          autoComplete="email"
          autoFocus
          required
          readOnly={isPending}
          value={email}
          onChange={changeEmail}
        />
      </label>
      {hasLoginError && (
        <FeedbackMessage role="alert">
          Не удалось войти. Попробуйте ещё раз.
        </FeedbackMessage>
      )}
      <Button className={styles.submit} type="submit" disabled={isPending}>
        {isPending ? "Входим…" : "Войти"}
      </Button>
    </form>
  );
});
