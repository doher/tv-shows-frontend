import styles from "./SearchFeedbackMessage.module.css";

interface SearchFeedbackMessageProps {
  kind: "status" | "error";
  message: string;
}

export const SearchFeedbackMessage = ({
  kind,
  message,
}: SearchFeedbackMessageProps) => (
  <p
    key={kind}
    className={styles.message}
    role={kind === "error" ? "alert" : "status"}
  >
    {message}
  </p>
);
