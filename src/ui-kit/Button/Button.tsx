import type { ButtonProps } from "./types";

import styles from "./Button.module.css";

export const Button = ({
  className,
  type = "button",
  ...props
}: ButtonProps) => {
  const buttonClassName = className
    ? `${styles.button} ${className}`
    : styles.button;

  return <button {...props} type={type} className={buttonClassName} />;
};
