import { requestJson } from "../../core/requestJson";
import type { ApiResponse } from "../../core/response";
import { apiBaseUrl } from "../apiBaseUrl";
import type { FeatureFlags } from "../types";

export const getFeatureFlags = (
  signal: AbortSignal,
): Promise<ApiResponse<FeatureFlags>> =>
  requestJson(`${apiBaseUrl}/feature-flags`, { signal });
