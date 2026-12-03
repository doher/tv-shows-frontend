import { memo } from "react";

import styles from "./SearchIcon.module.css";

export const SearchIcon = memo(() => (
  <svg
    className={styles.icon}
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <circle cx="11" cy="11" r="7" />
    <path d="m16 16 4 4" />
  </svg>
));
