import { useState } from "react";
import type { AccountProps } from "../Account";

interface AccountPresenter {
  status: "idle" | "pending" | "error";
  handleLogout: () => void;
}

export const usePresenter = (
  onLogout?: NonNullable<AccountProps["account"]>["onLogout"],
): AccountPresenter => {
  const [status, setStatus] = useState<AccountPresenter["status"]>("idle");

  const handleLogout = async (): Promise<void> => {
    if (!onLogout || status === "pending") {
      return;
    }

    setStatus("pending");
    const success = await onLogout();
    setStatus(success ? "idle" : "error");
  };

  return { status, handleLogout };
};
