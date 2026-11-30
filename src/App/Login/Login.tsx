import styles from "./Login.module.css";
import { LoginForm, type LoginFormProps } from "./LoginForm/LoginForm";

export interface LoginProps {
  searchHref: string;
  onLogin: LoginFormProps["onLogin"];
}

export const Login = ({ searchHref, onLogin }: LoginProps) => (
  <section className={styles.page}>
    <div className={styles.card}>
      <h1 className={styles.title}>Вход</h1>
      <p className={styles.description}>
        Введите email, чтобы открыть своё избранное.
      </p>
      <LoginForm onLogin={onLogin} />
      <a className={styles.back} href={searchHref}>
        Вернуться к поиску
      </a>
    </div>
  </section>
);
