import { memo } from "react";

import { routes } from "~/libs/router";

import { PageHeader } from "../components/PageHeader/PageHeader";
import { LoginForm } from "./LoginForm/LoginForm";

import styles from "./Login.module.css";

export const Login = memo(() => (
  <section className={styles.page}>
    <PageHeader />
    <div className={styles.card}>
      <h1 className={styles.title}>Вход</h1>
      <p className={styles.description}>
        Введите email, чтобы открыть своё избранное.
      </p>
      <LoginForm />
      <a className={styles.back} href={routes.search}>
        <span aria-hidden="true">←</span>К поиску
      </a>
    </div>
  </section>
));
