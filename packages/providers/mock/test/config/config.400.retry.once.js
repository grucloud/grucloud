import { mockConfig } from "./config.common.js";

export default mockConfig(
  (mock) => {
    mock
      .onPost("")
      .replyOnce(400, { error: { errors: [{ reason: "resourceNotReady" }] } });
  },
  { options: { onNoMatch: "passthrough" } }
);
