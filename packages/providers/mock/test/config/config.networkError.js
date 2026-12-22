import { mockConfig } from "./config.common.js";

export default mockConfig(
  (mock) => {
    mock.onGet("").networkError();
  },
  { baseURL: "http://mock:1234" }
);
