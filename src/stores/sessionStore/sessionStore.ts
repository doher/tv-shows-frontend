import type { Session } from "~/libs/http";
import { createStore } from "~/libs/state";
import { readSessionToken } from "~/libs/storage";

export type SessionState =
  | { readonly status: "loading" | "error" | "retrying" | "guest" }
  | { readonly status: "signedIn"; readonly session: Session };

export type SessionStatus = SessionState["status"];

class SessionStore {
  constructor(private current: SessionState) {}

  get state(): SessionState {
    return this.current;
  }

  setState(state: SessionState): void {
    this.current = state;
  }
}

const initialState: SessionState =
  readSessionToken() === null ? { status: "guest" } : { status: "loading" };

export const sessionStore = createStore(
  new SessionStore(initialState),
  "reference",
);
