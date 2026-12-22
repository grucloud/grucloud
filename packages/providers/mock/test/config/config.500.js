import { mockConfig } from "./config.common.js";

export default mockConfig(
  (mock) => {
    mock.onPost("").reply(500);
    mock.onDelete(/.*/).reply(500);
  },
  { options: { onNoMatch: "passthrough" } }
);
