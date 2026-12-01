import { makeAutoObservable } from "mobx";

import type { Session } from "~/api/types";

class SessionStore {
  private current: Session | null = null;

  constructor() {
    makeAutoObservable(this, {}, { deep: false });
  }

  get session(): Session | null {
    return this.current;
  }

  setSession(session: Session | null): void {
    this.current = session;
  }
}

export const sessionStore = new SessionStore();
