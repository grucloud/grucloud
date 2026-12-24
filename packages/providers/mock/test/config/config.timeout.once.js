import { ANY, mockConfig, timeout } from "./mockConfig.js";

export default mockConfig([
  { method: "GET", id: ANY, once: true, answer: timeout },
  { method: "POST", id: ANY, once: true, answer: timeout },
  { method: "DELETE", id: ANY, once: true, answer: timeout },
]);
