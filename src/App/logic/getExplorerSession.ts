import type { Session } from "~/api/types";

import type { ShowExplorerProps } from "../ShowExplorer/ShowExplorer";
import { clearSession } from "./tasks/clearSession";
import { logOut } from "./tasks/logOut";

export const getExplorerSession = ({
  email,
  token,
}: Session): NonNullable<ShowExplorerProps["session"]> => {
  const account = { email, onLogout: () => logOut(token) };
  const onSessionExpired = () => clearSession(token);

  return { token, account, onSessionExpired };
};
