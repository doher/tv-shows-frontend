import { makeAutoObservable } from "mobx";

import type { Session } from "~/libs/http";

export class SessionStore {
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
