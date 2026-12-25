import { ANY, NO_ID, mockConfig, reply } from "./mockConfig.js";

export default mockConfig([
  { method: "POST", id: NO_ID, answer: reply(500) },
  { method: "DELETE", id: ANY, answer: reply(500) },
]);
