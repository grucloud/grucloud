// What the cache of the stages costs
// https://aws.amazon.com/api-gateway/pricing
import { all, get, switchCase } from "riocuru";

const cacheItem = ({ cacheClusterSize = "0.5" }) => ({
  name: "cache",
  hour: ["ApiGatewayCache", cacheClusterSize],
});

// cost: cost.costOf(stageItems)
export const stageItems = switchCase(
  get("cacheClusterEnabled"),
  all([cacheItem]),
  []
);
