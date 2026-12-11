import type { SessionStatus } from "~/stores/sessionStore";

export interface SessionFeedbackContent {
  readonly message: string;
  readonly role: "status" | "alert";
  readonly retryButtonState: "hidden" | "enabled" | "disabled";
}

const checkingSessionMessage = "Проверяем вход…";

const feedbackByStatus: Record<SessionStatus, SessionFeedbackContent | null> = {
  guest: null,
  signedIn: null,
  loading: {
    message: checkingSessionMessage,
    role: "status",
    retryButtonState: "hidden",
  },
  error: {
    message: "Не удалось проверить вход.",
    role: "alert",
    retryButtonState: "enabled",
  },
  retrying: {
    message: checkingSessionMessage,
    role: "status",
    retryButtonState: "disabled",
  },
};

export const getSessionFeedback = (
  status: SessionStatus,
): SessionFeedbackContent | null => feedbackByStatus[status];
