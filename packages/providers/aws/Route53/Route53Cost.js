// What the zones and the health checks cost
// https://aws.amazon.com/route53/pricing
import {
  all,
  eq,
  compact,
  get,
  includes,
  isEmpty,
  isIn,
  pipe,
  size,
  startsWith,
  switchCase,
} from "riocuru";

// AWS bills the whole month, except when the zone is deleted within 12 hours. Also for the ones of Cloud Map.
// cost: cost.costOf(hostedZoneItems)
export const hostedZoneItems = () => [
  { name: "hosted zone", month: ["HostedZone"], minimumSeconds: 0 },
];

const FAST_INTERVAL = 10;

// The features to pay beside the health check
const toOptions = pipe(
  all([
    pipe(get("Type", ""), startsWith("HTTPS")),
    pipe(get("Type", ""), includes("STR_MATCH")),
    eq(get("RequestInterval"), FAST_INTERVAL),
    get("MeasureLatency"),
  ]),
  compact
);

// Without endpoint, or with one which the code does not tell: the price of AWS is for its own endpoints.
const toEndpoint = switchCase(
  pipe(get("Type"), isIn(["CALCULATED", "CLOUDWATCH_METRIC"])),
  "AWS",
  "Other"
);

const checkItem = (config) => ({
  name: "health check",
  month: ["HealthCheck", toEndpoint(config)],
});

const optionItem = (config) => ({
  name: "options",
  month: ["HealthCheckOption", toEndpoint(config)],
  quantity: pipe(config, toOptions, size),
});

const isRoutingControl = eq(get("Type"), "RECOVERY_CONTROL");

// The cluster of the routing controls is billed, not their health checks.
// cost: cost.costOf(healthCheckItems)
export const healthCheckItems = pipe(
  get("HealthCheckConfig", {}),
  switchCase(
    isRoutingControl,
    [],
    pipe(toOptions, isEmpty),
    all([checkItem]),
    all([checkItem, optionItem])
  )
);

// cost: cost.costOf(trafficPolicyInstanceItems)
export const trafficPolicyInstanceItems = () => [
  { name: "policy record", month: ["TrafficPolicyInstance"] },
];
