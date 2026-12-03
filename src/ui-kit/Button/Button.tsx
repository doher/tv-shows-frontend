import { type ComponentProps, memo } from "react";

import styles from "./Button.module.css";

type ButtonProps = ComponentProps<"button">;

export const Button = memo(
  ({ className, type = "button", ...props }: ButtonProps) => {
    const buttonClassName = className
      ? `${styles.button} ${className}`
      : styles.button;

    return <button {...props} type={type} className={buttonClassName} />;
  },
);
