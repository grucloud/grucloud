import { mockConfig, reply } from "./mockConfig.js";

export default mockConfig([
  { method: "GET", id: /^\w{3,}/, answer: reply(500) },
]);
