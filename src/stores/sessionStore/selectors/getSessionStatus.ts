import { type SessionStatus, sessionStore } from "../sessionStore";

export const getSessionStatus = (): SessionStatus => sessionStore.state.status;
