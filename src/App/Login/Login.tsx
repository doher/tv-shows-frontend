import { memo } from "react";

import { PageHeader } from "../components/PageHeader/PageHeader";
import { LoginForm, type LoginFormProps } from "./LoginForm/LoginForm";

import styles from "./Login.module.css";

export interface LoginProps {
  searchHref: string;
  onLogin: LoginFormProps["onLogin"];
}

export const Login = memo(({ searchHref, onLogin }: LoginProps) => (
  <section className={styles.page}>
    <PageHeader />
    <div className={styles.card}>
      <h1 className={styles.title}>Вход</h1>
      <p className={styles.description}>
        Введите email, чтобы открыть своё избранное.
      </p>
      <LoginForm onLogin={onLogin} />
      <a className={styles.back} href={searchHref}>
        <span aria-hidden="true">←</span>К поиску
      </a>
    </div>
  </section>
));
