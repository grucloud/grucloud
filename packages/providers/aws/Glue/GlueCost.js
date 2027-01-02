// What the development endpoints cost, and what runs by itself
// https://aws.amazon.com/glue/pricing
import { eq, get, switchCase } from "riocuru";

// The data processing units that AWS gives without number
const DEFAULT_NODES = 5;

// The data processing units of each worker
const WORKER_UNITS = { Standard: 1, "G.1X": 1, "G.2X": 2 };

const toWorkerUnits = ({ NumberOfWorkers, WorkerType = "Standard" }) =>
  NumberOfWorkers * WORKER_UNITS[WorkerType];

const toUnits = switchCase(
  get("NumberOfWorkers"),
  toWorkerUnits,
  get("NumberOfNodes", DEFAULT_NODES)
);

// cost: cost.costOf(devEndpointItems)
export const devEndpointItems = (endpoint) => [
  {
    name: "DPUs",
    hour: ["GlueDevEndpoint"],
    quantity: toUnits(endpoint),
    minimumSeconds: 600,
  },
];

// It depends on the duration of the runs.
const RUNS = [{ name: "runs", hour: ["Unknown"] }];

// cost: cost.costOf(crawlerItems)
export const crawlerItems = switchCase(get("Schedule"), RUNS, []);

// The other triggers wait for an event, or for the user.
// cost: cost.costOf(triggerItems)
export const triggerItems = switchCase(eq(get("Type"), "SCHEDULED"), RUNS, []);
