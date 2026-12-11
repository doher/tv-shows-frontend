import { type ChangeEvent, useCallback, useState } from "react";

interface EmailField {
  email: string;
  changeEmail: (event: ChangeEvent<HTMLInputElement>) => void;
}

export const useEmailField = (onEmailChange: () => void): EmailField => {
  const [email, setEmail] = useState("");

  const changeEmail = useCallback(
    (event: ChangeEvent<HTMLInputElement>): void => {
      setEmail(event.currentTarget.value);
      onEmailChange();
    },
    [onEmailChange],
  );

  return { email, changeEmail };
};
