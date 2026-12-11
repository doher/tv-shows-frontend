import { useEffect } from "react";

import { cancelSessionRestore, restoreSession } from "../tasks/restoreSession";

export const useRestoreSessionOnMount = (): void => {
  useEffect(() => {
    void restoreSession();

    return cancelSessionRestore;
  }, []);
};
