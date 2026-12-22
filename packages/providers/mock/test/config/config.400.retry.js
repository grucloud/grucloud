import { mockConfig } from "./config.common.js";

export default mockConfig(
  (mock) => {
    mock
      .onPost("")
      .reply(400, { error: { errors: [{ reason: "resourceNotReady" }] } });
  },
  { options: { onNoMatch: "passthrough" } }
);
