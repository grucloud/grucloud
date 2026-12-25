import { ANY, mockConfig, timeout } from "./mockConfig.js";

export default mockConfig([
  { method: "GET", id: ANY, answer: timeout },
  { method: "POST", id: ANY, answer: timeout },
  { method: "DELETE", id: ANY, answer: timeout },
]);
