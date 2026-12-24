import assert from "assert";
import {
  all,
  and,
  callProp,
  first,
  get,
  isEmpty,
  map,
  pipe,
  tap,
  tryCatch,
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

export const testEnd2End = ({
  programOptions,
  commandOptions,
  graphOptions,
  title,
  listOptions,
  outputDir = "",
  steps = [],
  doGraph = !process.env.CONTINUOUS_INTEGRATION,
  destroyAll = true,
}) =>
  tryCatch(
    pipe(
      () => steps,
      first,
      tap((step) => {
        assert(step, `missing first step`);
      }),
      all({
        createStack: get("createStack"),
        createResources: get("createResources"),
        configs: get("configs"),
        programOptions: () => programOptions,
      }),
      Cli,
      (cli) =>
        pipe(
          () => ({}),
          cli.info,
          tap.if(
            () => doGraph,
            () =>
              cli.graphTree({
                commandOptions: { title },
                programOptions: { noOpen: true },
              })
          ),
          tap.if(
            () => doGraph,
            () =>
              cli.graphTarget({
                commandOptions: { title, ...graphOptions },
                programOptions: { noOpen: true },
              })
          ),
          () => ({ commandOptions: { force: true, all: destroyAll } }),
          cli.planDestroy,
          // () =>
          //   cli.list({
          //     commandOptions: {
          //       our: true,
          //       canBeDeleted: true,
          //       json: "artifacts/inventoryAfterDestroy.json",
          //     },
          //   }),
          () => ({ commandOptions: { force: true } }),
          cli.planApply,
          // () =>
          //   cli.list({
          //     commandOptions: { our: true, canBeDeleted: true },
          //   }),
          () => ({
            commandOptions: {
              inventory: "artifacts/inventory.json",
              outputDir,
              outputEnv: "default.template.env",
              prompt: false,
              ...commandOptions,
            },
          }),
          cli.genCode,
          () => ({
            name: `planQuery`,
            fn: pipe(() => ({}), cli.planQuery),
            config: { retryCount: 2, retryDelay: 5e3 },
            isExpectedResult: isEmptyPlan,
          }),
          retryCall,
          // () =>
          //   cli.list({
          //     programOptions: {
          //       json: "artifacts/inventory.json",
          //       noOpen: true,
          //     },
          //     commandOptions: {
          //       ...listOptions,
          //     },
          //   }),

          // () =>
          //   cli.list({
          //     programOptions: {
          //       json: "artifacts/inventory.json",
          //       noOpen: true,
          //     },
          //     commandOptions: {
          //       graph: true,
          //       //our: true,
          //       ...listOptions,
          //     },
          //   }),
          () => steps,
          callProp("splice", 1),
          map.series(({ createStack, createResources, configs }) =>
            pipe(
              () => ({
                programOptions,
                createStack,
                createResources,
                configs,
              }),
              Cli,
              (cliNext) =>
                pipe(
                  () => ({}),
                  cliNext.info,
                  () => ({ commandOptions: { force: true } }),
                  cliNext.planApply,
                  () => ({
                    commandOptions: {
                      canBeDeleted: true,
                      json: "artifacts/inventoryAfterUpdate.json",
                    },
                  }),
                  cli.list,
                  () => ({
                    name: `planQuery`,
                    fn: pipe(() => ({}), cliNext.planQuery),
                    config: {
                      repeatCount: 1,
                      retryCount: 6 * 5,
                      retryDelay: 10e3,
                    },
                    isExpectedResult: isEmptyPlan,
                  }),
                  retryCall
                )()
            )()
          ),
          () => ({ commandOptions: { force: true } }),
          cli.planDestroy,
          // () =>
          //   cli.list({
          //     commandOptions: { canBeDeleted: true, defaultExclude: true },
          //     json: "artifacts/inventoryAfterDestroy.json",
          //   }),
          tap((policies) => {
            logger.debug(` ${title}: done`);
          })
        )()
    ),
    pipe(
      tap((err) => {
        logger.error(`Error running tests '${title}':`);
        logger.error(util.inspect(err, { depth: 8 }));
        logger.error(err.stack);
      }),
      get("stack"),
      Error,
      (err) => Promise.reject(err)
    )
  )();
