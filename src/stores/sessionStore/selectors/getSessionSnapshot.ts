import { type SessionState, sessionStore } from "../sessionStore";

export const getSessionSnapshot = (): SessionState => sessionStore.state;
