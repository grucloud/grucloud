import { ANY, mockConfig, reply } from "./mockConfig.js";

export default mockConfig([
  { method: "GET", id: ANY, answer: reply(404) },
  { method: "POST", id: ANY, answer: reply(404) },
  { method: "DELETE", id: ANY, answer: reply(404) },
]);
