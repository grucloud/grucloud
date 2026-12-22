import { mockConfig } from "./config.common.js";

export default mockConfig(
  (mock) => {
    mock.onGet(/.*/).timeout().onPost(/.*/).timeout().onDelete(/.*/).timeout();
  },
  { options: { onNoMatch: "passthrough" } }
);
