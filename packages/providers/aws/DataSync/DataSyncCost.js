// A task is billed when it runs: for the data which is copied, and for each execution in Enhanced mode
// https://aws.amazon.com/datasync/pricing
import { get, switchCase } from "riocuru";

// Without a schedule, it does not run until somebody starts it.
export const taskItems = switchCase(
  get("Schedule"),
  [{ name: "executions", month: ["Executions"] }],
  []
);
