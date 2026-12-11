import { getSession } from "./getSession";

export const getSessionToken = (): string | undefined => getSession()?.token;
