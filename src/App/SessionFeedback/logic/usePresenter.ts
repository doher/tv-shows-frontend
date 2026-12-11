import { useStoreValue } from "~/libs/state";
import { getSessionStatus } from "~/stores/sessionStore";

import {
  getSessionFeedback,
  type SessionFeedbackContent,
} from "./utils/getSessionFeedback";

interface SessionFeedbackPresenter {
  feedback: SessionFeedbackContent | null;
}

export const usePresenter = (): SessionFeedbackPresenter => {
  const status = useStoreValue(getSessionStatus);
  const feedback = getSessionFeedback(status);

  return { feedback };
};
