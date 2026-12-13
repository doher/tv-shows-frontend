import { useRoute } from "~/libs/router";
import { useStoreValue } from "~/libs/state";
import { getSessionStatus } from "~/stores/sessionStore";

import { useRedirectFromLogin } from "./hooks/useRedirectFromLogin";
import { useRestoreSessionOnMount } from "./hooks/useRestoreSessionOnMount";
import { clearSession } from "./tasks/clearSession";
import { type AppPage, getAppPage } from "./utils/getAppPage";

interface AppPresenter {
  page: AppPage;
  clearSession: typeof clearSession;
  restoreSession: () => Promise<void>;
}

export const usePresenter = (): AppPresenter => {
  const route = useRoute();
  const sessionStatus = useStoreValue(getSessionStatus);

  const { restoreSession } = useRestoreSessionOnMount();
  useRedirectFromLogin(route, sessionStatus);

  const page = getAppPage(route, sessionStatus);

  return { page, clearSession, restoreSession };
};
