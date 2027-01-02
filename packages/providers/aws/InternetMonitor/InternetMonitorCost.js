// What the resources to monitor cost, without the city networks, which depend on their traffic
// https://aws.amazon.com/cloudwatch/pricing
import { get, pipe, size } from "riocuru";

// cost: cost.costOf(monitorItems)
export const monitorItems = (monitor) => [
  {
    name: "resources",
    hour: ["InternetMonitorResource"],
    quantity: pipe(monitor, get("Resources", []), size),
  },
];
