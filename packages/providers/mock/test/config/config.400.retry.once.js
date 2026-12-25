import { NO_ID, mockConfig, reply } from "./mockConfig.js";

export default mockConfig([
  {
    method: "POST",
    id: NO_ID,
    once: true,
    answer: reply(400, { error: { errors: [{ reason: "resourceNotReady" }] } }),
  },
]);
