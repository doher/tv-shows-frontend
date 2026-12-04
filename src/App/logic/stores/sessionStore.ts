import type { Session } from "~/libs/http";
import { createStore } from "~/libs/state";

class SessionStore {
  private current: Session | null = null;

  get session(): Session | null {
    return this.current;
  }

  setSession(session: Session | null): void {
    this.current = session;
  }
}

export type { SessionStore };

export const createSessionStore = (): SessionStore =>
  createStore(new SessionStore(), "reference");
