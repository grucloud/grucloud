import assert from "assert";
import { copyFile, mkdir } from "node:fs/promises";
import path from "node:path";
import {
  all,
  and,
  append,
  assign,
  eq,
  every,
  filterOut,
  first,
  get,
  identity,
  isEmpty,
  map,
  objOf,
  pipe,
  prepend,
  some,
  switchCase,
  tap,
  tryCatch,
  unless,
  reject,
  join,
  slice,
} from "riocuru";
import util from "node:util";
import createLogger from "./logger.js";
import { Cli } from "./cli/cliCommands.js";
import { retryCall } from "./Retry.js";
const logger = createLogger({ prefix: "ProviderGru" });

process.on("uncaughtException", function (err) {
  console.error("ERROR: uncaughtException");
  console.error(err);
  console.error(err.stack);
});

export const isEmptyPlan = pipe(
  get("resultQuery.results[0]"),
  and(pipe(get("resultCreate"), isEmpty), pipe(get("resultDestroy"), isEmpty))
);

const inventory = "artifacts/inventory.json";

// Each function below gets the options of testEnd2End, and the cli.

const createStepCli = ({ createCli, programOptions, step }) =>
  pipe(
    () => step,
    all({
      createStack: get("createStack"),
      createResources: get("createResources"),
      configs: get("configs"),
      programOptions: () => programOptions,
    }),
    createCli
  )();

const createFirstCli = ({ steps, ...options }) =>
  pipe(
    () => steps,
    first,
    tap((step) => {
      assert(step, `missing first step`);
    }),
    (step) => ({ ...options, step }),
    createStepCli
  )();

const displayInfo = ({ cli }) => cli.info({});

const drawTree = ({ cli, title }) =>
  pipe(
    () => ({ commandOptions: { title }, programOptions: { noOpen: true } }),
    cli.graphTree
  )();

const drawTarget = ({ cli, title, graphOptions }) =>
  pipe(
    () => ({
      commandOptions: { title, ...graphOptions },
      programOptions: { noOpen: true },
    }),
    cli.graphTarget
  )();

const drawGraphs = tap.if(get("doGraph"), pipe(tap(drawTree), tap(drawTarget)));

const deploy = ({ cli }) =>
  pipe(() => ({ commandOptions: { force: true } }), cli.planApply)();

// What is left from a previous run
const destroyBefore = ({ cli, destroyAll }) =>
  pipe(
    () => ({ commandOptions: { force: true, all: destroyAll } }),
    cli.planDestroy
  )();

const destroyAfter = ({ cli }) =>
  pipe(() => ({ commandOptions: { force: true } }), cli.planDestroy)();

// The inventory of the first step, the code is generated from it at the end.
const writeInventory = ({ cli, commandOptions }) =>
  pipe(
    () => ({ commandOptions: { all: true, inventory, ...commandOptions } }),
    cli.list
  )();

const listAfterUpdate = ({ cli }) =>
  pipe(
    () => ({
      commandOptions: {
        canBeDeleted: true,
        json: "artifacts/inventoryAfterUpdate.json",
      },
    }),
    cli.list
  )();

// Seed outputDir with the current resources.js so gencode still compares against it
// and sets doSave=false when nothing changed (failing non-empty plans as expected).
const prepareOutputDir = ({ outputDir, programOptions }) =>
  pipe(
    () => programOptions?.workingDirectory ?? process.cwd(),
    (baseDir) => ({
      source: path.resolve(baseDir, "resources.js"),
      targetDir: path.resolve(baseDir, outputDir),
    }),
    tap(({ targetDir }) => mkdir(targetDir, { recursive: true })),
    ({ source, targetDir }) =>
      tryCatch(
        () => copyFile(source, path.join(targetDir, "resources.js")),
        () => undefined
      )()
  );

const generateCode = ({ cli, outputDir, programOptions, commandOptions }) =>
  pipe(
    () => ({
      commandOptions: {
        inventory,
        outputDir,
        outputEnv: "default.template.env",
        prompt: false,
        ...commandOptions,
        inventoryFetch: false,
        // The S3 objects and the blobs are already destroyed.
        skipAssets: true,
      },
    }),
    tap.if(
      () => outputDir,
      prepareOutputDir({ outputDir, programOptions })
    ),
    cli.genCode
  )();

const planRetryConfig = switchCase(
  () => process.env.AWS_ENDPOINT_URL,
  assign({ retryCount: 0 }),
  identity
);

// false when the plan still has something to deploy after the retries.
// A plan which cannot be computed is an error.
const isPlanEmpty =
  (config) =>
  ({ cli }) =>
    tryCatch(
      pipe(
        () => config,
        planRetryConfig,
        (retryConfig) => ({
          name: `planQuery`,
          fn: pipe(() => ({}), cli.planQuery),
          config: retryConfig,
          isExpectedResult: isEmptyPlan,
        }),
        retryCall,
        () => true
      ),
      switchCase(eq(get("type"), "retryCall"), false, reject)
    )();

const runFirstStep = pipe(
  tap(deploy),
  tap(writeInventory),
  isPlanEmpty({ retryCount: 2, retryDelay: 5e3 })
);

const runUpdateStep = (options) => (step) =>
  pipe(
    () => options,
    assign({ step: () => step }),
    createStepCli,
    objOf("cli"),
    tap(displayInfo),
    tap(deploy),
    tap(() => listAfterUpdate(options)),
    isPlanEmpty({ repeatCount: 1, retryCount: 6 * 5, retryDelay: 10e3 })
  )();

const runUpdateSteps = ({ steps, ...options }) =>
  pipe(() => steps, slice(1), map.series(runUpdateStep(options)))();

// AWS and the others add new properties over time: gencode writes them in resources.js,
// and the next run has an empty plan. Without new code, running again does not help.
const reportPlans = ({ plansEmpty, generated }) =>
  pipe(
    () => plansEmpty,
    Object.entries,
    filterOut(get("[1]")),
    map(([index]) => Number(index) + 1),
    join(", "),
    prepend("the plan is not empty after being deployed, step(s): "),
    switchCase(
      pipe(() => generated, some(get("resources.doSave"))),
      pipe(
        prepend("WARNING: "),
        append(". The generated code has changed: review it and run again."),
        (message) => {
          console.warn(message);
        }
      ),
      pipe(append(". The generated code has not changed."), Error, reject)
    )
  )();

const checkPlans = unless(
  pipe(get("plansEmpty"), every(identity)),
  reportPlans
);

const logError =
  ({ title }) =>
  (error) => {
    logger.error(`Error running tests '${title}':`);
    logger.error(util.inspect(error, { depth: 8 }));
    logger.error(error.stack);
  };

const defaultOutputDir = switchCase(
  () => process.env.AWS_ENDPOINT_URL,
  "artifacts",
  ""
);

const assignDefaults = assign({
  outputDir: ({ outputDir, title }) =>
    outputDir ?? defaultOutputDir({ title }),
  steps: get("steps", []),
  doGraph: get("doGraph", !process.env.CONTINUOUS_INTEGRATION),
  destroyAll: get("destroyAll", true),
  createCli: get("createCli", () => Cli),
});

export const testEnd2End = (options) =>
  tryCatch(
    pipe(
      () => options,
      assignDefaults,
      assign({ cli: createFirstCli }),
      tap(displayInfo),
      tap(drawGraphs),
      tap(destroyBefore),
      assign({ isFirstPlanEmpty: runFirstStep }),
      assign({ areUpdatePlansEmpty: runUpdateSteps }),
      tap(destroyAfter),
      // Last: a failure here does not leave the resources deployed.
      assign({ generated: generateCode }),
      assign({
        plansEmpty: ({ isFirstPlanEmpty, areUpdatePlansEmpty }) => [
          isFirstPlanEmpty,
          ...areUpdatePlansEmpty,
        ],
      }),
      tap(checkPlans),
      tap(({ title }) => {
        logger.debug(` ${title}: done`);
      })
    ),
    pipe(tap(logError(options)), get("stack"), Error, reject)
  )();
