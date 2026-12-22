import { mockConfig } from "./config.common.js";

export default mockConfig(
  (mock) => {
    mock.onGet(/^\/\w{3,}/).reply(500);
  },
  { options: { onNoMatch: "passthrough" } }
);
