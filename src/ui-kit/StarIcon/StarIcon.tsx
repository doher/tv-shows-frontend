import styles from "./StarIcon.module.css";

export interface StarIconProps {
  variant: "outlined" | "filled" | "filled-amber";
}

export const StarIcon = ({ variant }: StarIconProps) => (
  <span
    aria-hidden="true"
    className={variant === "filled-amber" ? styles.amber : undefined}
  >
    {variant === "outlined" ? "☆" : "★"}
  </span>
);
