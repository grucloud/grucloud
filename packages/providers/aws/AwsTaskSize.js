// The sizes of a task of ECS, or of an instance of App Runner: "1024" or "1 vCPU", "2048" or "2 GB"
import { switchCase } from "riocuru";

const hasUnit = (size) => /[a-z]/i.test(size);

// In vCPUs, or in GB. NaN when it is missing.
export const parseTaskSize = switchCase(
  hasUnit,
  parseFloat,
  (units) => Number(units) / 1024
);
