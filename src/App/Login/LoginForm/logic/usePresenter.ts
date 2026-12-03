import {
  type ChangeEvent,
  type SubmitEvent,
  useCallback,
  useState,
} from "react";

import type { LoginFormProps } from "../LoginForm";
import { type LoginStatus, useLoginRequest } from "./useLoginRequest";

interface LoginFormPresenter {
  email: string;
  status: LoginStatus;
  changeEmail: (event: ChangeEvent<HTMLInputElement>) => void;
  submit: (event: SubmitEvent<HTMLFormElement>) => void;
}

export const usePresenter = (
  onLogin: LoginFormProps["onLogin"],
): LoginFormPresenter => {
  const [email, setEmail] = useState("");
  const { status, resetStatus, submitEmail } = useLoginRequest(onLogin);

  const changeEmail = useCallback(
    (event: ChangeEvent<HTMLInputElement>): void => {
      setEmail(event.currentTarget.value);
      resetStatus();
    },
    [resetStatus],
  );

  const submit = useCallback(
    (event: SubmitEvent<HTMLFormElement>): void => {
      event.preventDefault();
      void submitEmail(email);
    },
    [submitEmail, email],
  );

  return { email, status, changeEmail, submit };
};
