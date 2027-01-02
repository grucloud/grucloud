// The sizes of a task of ECS, or of an instance of App Runner: "1024" or "1 vCPU", "2048" or "2 GB"
import { switchCase } from "riocuru";

const hasUnit = (size) => /^[\d.]+ *(vcpu|gb)$/i.test(size);

const isNumber = (size) => /^\d+$/.test(size);

// In vCPUs, or in GB. NaN when it is missing, or in another unit, that AWS does not take.
export const parseTaskSize = switchCase(
  hasUnit,
  parseFloat,
  isNumber,
  (units) => Number(units) / 1024,
  NaN
);
