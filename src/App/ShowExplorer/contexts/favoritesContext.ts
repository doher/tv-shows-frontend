import { createContext } from "react";

import type { FavoritesModel } from "../types";

export const FavoritesContext = createContext<FavoritesModel | null>(null);
