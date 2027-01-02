// A task is billed when it runs: for the data which is copied, and for each execution in Enhanced mode
// https://aws.amazon.com/datasync/pricing
import { and, eq, get, not, switchCase } from "riocuru";

// The schedule is enabled by default.
const isScheduled = and(
  get("Schedule"),
  not(eq(get("Schedule.Status"), "DISABLED"))
);

// Without a schedule, it does not run until somebody starts it.
export const taskItems = switchCase(
  isScheduled,
  [{ name: "executions", month: ["Executions"] }],
  []
);
