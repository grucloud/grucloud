import { mockConfig } from "./config.common.js";

export default mockConfig(
  (mock) => {
    mock
      .onGet(/.*/)
      .timeoutOnce()
      .onPost(/.*/)
      .timeoutOnce()
      .onDelete(/.*/)
      .timeoutOnce();
  },
  { options: { onNoMatch: "passthrough" } }
);
