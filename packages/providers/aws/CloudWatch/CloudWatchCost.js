// What the alarms and the dashboards cost
// https://aws.amazon.com/cloudwatch/pricing
import {
  filterMap,
  get,
  gt,
  isEmpty,
  pipe,
  pluck,
  prepend,
  size,
  some,
  switchCase,
} from "riocuru";

// An alarm which is evaluated more often has a high resolution.
const STANDARD_PERIOD = 60;

const isShort = gt(STANDARD_PERIOD);

const toMetricStats = pipe(get("Metrics", []), filterMap(get("MetricStat")));

const toResolution = switchCase(
  (alarm) =>
    pipe(
      alarm,
      toMetricStats,
      pluck("Period"),
      prepend(alarm.Period),
      some(isShort)
    ),
  "HighResolution",
  "Standard"
);

// AWS bills each metric that a Metrics Insights query reads, which the code does not tell.
const isQuery = ({ Expression }) => /\bselect\b/i.test(Expression);

const hasQuery = pipe(get("Metrics", []), some(isQuery));

// The upper and the lower bands of an anomaly detection
const toBands = switchCase(get("ThresholdMetricId"), 2, 0);

const toMetricCount = switchCase(
  hasQuery,
  NaN,
  pipe(get("Metrics", []), isEmpty),
  1,
  pipe(toMetricStats, size)
);

// cost: cost.costOf(metricAlarmItems)
export const metricAlarmItems = (alarm) => [
  {
    name: "metrics",
    month: ["MetricAlarm", toResolution(alarm)],
    quantity: toMetricCount(alarm) + toBands(alarm),
  },
];

// cost: cost.costOf(compositeAlarmItems)
export const compositeAlarmItems = () => [
  { name: "alarm", month: ["CompositeAlarm"] },
];

// cost: cost.costOf(dashboardItems)
export const dashboardItems = () => [
  { name: "dashboard", month: ["Dashboard"] },
];
