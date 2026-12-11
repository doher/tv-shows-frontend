import { type ChangeEvent, type SubmitEvent, useCallback } from "react";

import { useEmailField } from "./hooks/useEmailField";
import { useLoginRequest } from "./hooks/useLoginRequest";

interface LoginFormPresenter {
  email: string;
  isPending: boolean;
  hasLoginError: boolean;
  changeEmail: (event: ChangeEvent<HTMLInputElement>) => void;
  submit: (event: SubmitEvent<HTMLFormElement>) => void;
}

export const usePresenter = (): LoginFormPresenter => {
  const { status, clearLoginError, requestLogin } = useLoginRequest();
  const { email, changeEmail } = useEmailField(clearLoginError);

  const submit = useCallback(
    (event: SubmitEvent<HTMLFormElement>): void => {
      event.preventDefault();
      void requestLogin(email);
    },
    [requestLogin, email],
  );

  return {
    email,
    isPending: status === "pending",
    hasLoginError: status === "error",
    changeEmail,
    submit,
  };
};
