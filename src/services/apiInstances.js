import env from "../config/env";

import createApiClient from "./apiClient";

export const userApi = createApiClient(
  env.USER_API_URL
);

export const agentApi = createApiClient(
  env.AGENT_API_URL
);

export const digitalApi = createApiClient(
  env.DIGITAL_API_URL
);