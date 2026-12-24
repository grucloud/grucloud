import { createLogger } from "@grucloud/winston";
import { append, get, objOf, pipe, switchCase } from "riocuru";

const files = [
  { filename: "artifacts/grucloud-error.log", level: "error" },
  { filename: "artifacts/grucloud-debug.log", level: "debug" },
];

const consoleOutputs = switchCase(
  get("CONTINUOUS_INTEGRATION"),
  () => [{ stream: process.stdout, level: "info" }],
  () => []
);

export default pipe(
  process.env,
  consoleOutputs,
  append(files),
  objOf("outputs"),
  createLogger
);
