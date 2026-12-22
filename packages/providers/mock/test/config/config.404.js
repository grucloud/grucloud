import { BASE_URL, mockConfig } from "./config.common.js";

export default mockConfig(
  (mock) => {
    mock.onGet("").reply(404);
  },
  { baseURL: BASE_URL }
);
