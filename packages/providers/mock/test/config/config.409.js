import { mockConfig } from "./config.common.js";

export default mockConfig(
  (mock) => {
    mock.onPost("").reply(409);
  },
  { options: { onNoMatch: "passthrough" } }
);
