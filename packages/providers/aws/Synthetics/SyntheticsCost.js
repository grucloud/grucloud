// What the runs of the canaries cost, without the function, the logs, the metrics and the bucket that they use
// https://aws.amazon.com/cloudwatch/pricing
import { eq, get, isNil, match, pipe, switchCase } from "riocuru";

const MINUTES_PER_MONTH = 730 * 60;

const toUnit = switchCase(eq("hour"), 60, 1);

// "rate(5 minutes)" => 5. NaN for a cron expression.
const toMinutes = pipe(
  get("Schedule.Expression", ""),
  match(/^rate\((\d+) (minute|hour)s?\)$/),
  switchCase(isNil, NaN, ([, count, unit]) => count * toUnit(unit))
);

const runItem = (minutes) => ({
  name: "runs",
  month: ["CanaryRun"],
  quantity: MINUTES_PER_MONTH / minutes,
  // Created without being started
  minimumSeconds: 0,
});

// "rate(0 minute)" only runs once, when it is started.
// cost: cost.costOf(canaryItems)
export const canaryItems = pipe(
  toMinutes,
  switchCase(eq(0), [], (minutes) => [runItem(minutes)])
);
