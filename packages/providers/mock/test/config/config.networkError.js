import { ANY, mockConfig, networkError } from "./mockConfig.js";

export default mockConfig([
  { method: "GET", id: ANY, answer: networkError },
  { method: "POST", id: ANY, answer: networkError },
  { method: "DELETE", id: ANY, answer: networkError },
]);
