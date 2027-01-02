import assert from "assert";
import { countOf } from "@grucloud/pluralize";
import { injectAnswers, prompt } from "@grucloud/prompts";
import { promises as fs } from "fs";
import path from "path";
import util from "node:util";
import { displayLive } from "./displayUtils.js";
import {
  all,
  and,
  assign,
  callProp,
  defaultsDeep,
  eq,
  evolve,
  filter,
  find,
  filterOut,
  first,
  flatMap,
  forEach,
  get,
  gt,
  identity,
  isEmpty,
  isFunction,
  map,
  not,
  or,
  pipe,
  pluck,
  prepend,
  reduce,
  size,
  some,
  switchCase,
  tap,
  tryCatch,
  uniq,
  unless,
  when,
  lte,
  lt,
  reject,
  join,
  slice,
  toUpperCase,
  isNotEmpty,
  objOf,
} from "riocuru";
import { envLoader } from "./EnvLoader.js";
import createLogger from "../logger.js";
import * as YAML from "./json2yaml.js";
import {
  runAsyncCommand,
  displayProviderList,
  setupProviders,
  saveToJson,
  defaultTitle,
} from "./cliUtils.js";
import { ConfigLoader } from "./ConfigLoader.js";
import { createProviderMaker } from "./infra.js";
import {
  displayPlan,
  displayPlanCost,
  displayPrices,
  displayPlanSummary,
  displayPlanDestroySummary,
  displayListSummary,
} from "./displayUtils.js";
import { convertError, HookType } from "../Common.js";
import { tos } from "../tos.js";
import { graphToSvg, mindmapToSvg } from "./toSvg.js";
const logger = createLogger({ prefix: "CliCommands" });
const DisplayAndThrow =
  ({ name }) =>
  (error) =>
    pipe(
      tap(() => {
        displayError({ name, error });
      }),
      () => ({
        code: 422,
        error: { message: error.message, displayed: true, ...error },
      }),
      reject
    )();

const throwIfError = tap.if(get("error"), reject);

const formatResource = ({ providerName, type, name, id }) =>
  pipe(
    tap(() => {
      assert(providerName);
      assert(type);
      assert(name ?? id);
    }),
    () => `${providerName}/${type}/${name ?? id}`
  )();

const countDeployResources = pipe(
  tap((results) => {
    assert(Array.isArray(results));
  }),
  filterOut(get("error")),
  reduce(
    (acc, value) =>
      pipe(
        value,
        tap((value) => {
          assert(Array.isArray(value.resultCreate), "resultCreate");
          assert(Array.isArray(value.resultDestroy), "resultDestroy");
        }),
        all({
          providerDelta: pipe(
            or(
              pipe(get("resultCreate"), isNotEmpty),
              pipe(get("resultDestroy"), isNotEmpty)
            ),
            Number
          ),
          createCount: pipe(get("resultCreate"), size),
          destroyCount: pipe(get("resultDestroy"), size),
          typesCount: pipe(
            get("resultCreate"),
            pluck("resource.type"),
            uniq,
            size
          ),
        }),
        ({ providerDelta, createCount, destroyCount, typesCount }) => ({
          providers: acc.providers + providerDelta,
          //TODO count types for destroy
          types: acc.types + typesCount,
          create: acc.create + createCount,
          destroy: acc.destroy + destroyCount,
        })
      ),
    { providers: 0, types: 0, create: 0, destroy: 0 }
  )
);

const hasPlans = pipe(
  get("results"),
  //filter(not(get("error"))),
  some(
    or(
      pipe(get("resultCreate"), isNotEmpty),
      pipe(get("resultDestroy"), isNotEmpty)
    )
  )
);

const displayLiveError = pipe(
  get("results"),
  filter(get("error")),
  forEach(
    pipe(
      tap(({ type, error }) => {
        console.error(`${type}: ${error.message}`);
      }),
      tap.if(get("error.stack"), ({ error }) => {
        console.error(error.stack);
      })
    )
  )
);

const displayPlanQueryErrorResult = pipe(
  filter(get("error")),
  forEach(({ resource, error }) => {
    console.error(`Resource: ${resource.uri}`);
    console.log(YAML.stringify(convertError({ error })));
  })
);

const displayPlanApplyErrorResult = pipe(
  filter(get("error")),
  forEach(({ error, item: { resource } }) => {
    console.error(`Resource: ${resource.uri}`);
    console.log(YAML.stringify(convertError({ error })));
  })
);

const displayErrorHooks = pipe(
  get("resultsHook"),
  when(
    get("error"),
    pipe(
      get("results"),
      tap((xx) => {
        logger.debug(tos(xx));
      }),
      pluck("result"),
      tap((xx) => {
        logger.debug(tos(xx));
      }),
      filter(get("error")),
      flatMap(get("results")),
      tap((xx) => {
        logger.debug(tos(xx));
      }),
      filter(get("error")),
      tap((xx) => {
        logger.debug(tos(xx));
      }),
      flatMap(get("results")),
      tap((xx) => {
        logger.debug(tos(xx));
      }),
      filter(get("error")),
      forEach(({ error, hookName, providerName, hookType, action }) => {
        assert(providerName);
        console.log(
          `Error running hook '${providerName}::${hookName}::${hookType}::${
            action ?? "init"
          }'`
        );
        console.log(YAML.stringify(convertError({ error })));
      })
    )
  )
);

const displayErrorResults = ({ results = [], name }) =>
  pipe(
    results,
    tap.if(
      isNotEmpty,
      pipe(
        filter(get("error")),
        forEach(
          pipe(
            tap.if(
              and(get("error"), not(get("error.displayed"))),
              ({ error }) => {
                console.log(YAML.stringify(convertError({ error, name })));
              }
            ),
            tap.if(
              get("resultQuery"),
              pipe(
                get("resultQuery"),
                tap.if(
                  get("lives.error"),
                  pipe(get("lives"), displayLiveError)
                ),
                tap((resultQuery) => {
                  displayPlanQueryErrorResult(resultQuery.resultCreate);
                  displayPlanQueryErrorResult(resultQuery.resultDestroy);
                })
              )
            ),
            tap.if(
              get("result.resultCreate.results"),
              pipe(
                get("result.resultCreate.results"),
                displayPlanApplyErrorResult
              )
            ),
            tap.if(
              get("result.resultDestroy.results"),
              pipe(
                get("result.resultDestroy.results"),
                displayPlanApplyErrorResult
              )
            ),
            tap.if(
              get("result.results"),
              pipe(
                get("result.results"),
                filter(get("error")),
                forEach(
                  pipe(
                    tap.if(get("item"), ({ item }) => {
                      console.log(`Resource ${formatResource(item.resource)}`);
                    }),
                    tap.if(get("client"), ({ client }) => {
                      console.log(`Client ${client.type}`);
                    }),
                    tap.if(get("type"), ({ type }) => {
                      console.log(`Client ${type}`);
                    }),
                    tap(({ error }) => {
                      console.log(
                        YAML.stringify(convertError({ error, name }))
                      );
                    })
                  )
                )
              )
            )
          )
        )
      )
    )
  );

//TODO
const displayListError = (input) =>
  pipe(
    () => input,
    flatMap(get("results")),
    filter(get("error")),
    map(
      pipe(
        tap(({ error, providerName, groupType }) => {
          assert(groupType);
          console.error(`Resource ${providerName}::${groupType}`);
          console.error(YAML.stringify(convertError({ error })));
        })
      )
    )
  )();

const displayError = ({ name, error }) =>
  pipe(
    tap(() => {
      assert(error);
      assert(name);
      console.error(`ERROR running command '${name}', See grucloud-error.log`);
    }),
    tap.if(
      () => error.stack,
      () => {
        console.error(error.stack);
      }
    ),
    tap(() => {
      displayErrorResults({ name, results: error.results });
      displayErrorResults({ name, results: error.resultQuery?.results });
      displayErrorResults({ name, results: error.resultDeploy?.results });
      displayErrorResults({ name, results: error.resultDestroy?.results });
      displayErrorHooks({ name, resultsHook: error.resultHook });
    }),
    tap.if(
      () => error.lives?.error,
      () => {
        displayListError(error.lives.json);
      }
    )
  )();

const displayCommandHeader = ({ providers, verb }) =>
  `${verb} resources on ${countOf("provider")(
    providers.length
  )}: ${displayProviderList(providers)}`;

// Plan Query
const doPlanQuery = ({ commandOptions } = {}) =>
  pipe(
    tap((input) => {
      //logger.debug("doPlanQuery");
      assert(input.providerGru);
      assert(
        pipe(input, get("providerGru"), callProp("getProviders"), isNotEmpty)
      );
    }),
    ({ providerGru }) =>
      pipe(
        providerGru,
        callProp("getProviders"),
        (providers) => ({
          text: displayCommandHeader({
            providers,
            verb: "Querying",
          }),
          command: ({ onStateChange }) =>
            pipe(
              providers,
              map.series(
                callProp("spinnersStartQuery", {
                  onStateChange,
                  options: commandOptions,
                })
              ),
              all({
                start: pipe(
                  () => ({ onStateChange }),
                  providerGru.startProvider
                ),
              }),
              unless(get("start.error"), ({ start }) =>
                pipe(
                  providerGru.planQuery({
                    onStateChange,
                    commandOptions,
                    providers,
                  }),
                  defaultsDeep({ start })
                )()
              )
            ),
        }),
        runAsyncCommand
      ),
    tap((result) => {
      assert(result);
    }),
    assign({ error: some(get("error")) }),
    //TODO create own function
    tap.if(
      //not(get("error")),
      () => true,
      pipe(
        tap((result) => {
          assert(result);
        }),
        get("resultQuery.results", []),
        tap((result) => {
          assert(result);
        }),
        forEach(({ providerName, resultCreate, resultDestroy }) =>
          displayPlan({
            providerName,
            newOrUpdate: resultCreate,
            destroy: resultDestroy,
          })
        ),
        tap(displayPlanSummary),
        tap(displayPlanCost),
        tap((result) => {
          assert(result);
        })
      )
    )
  );

const displayQueryNoPlan = () =>
  console.log("Nothing to deploy, everything is up to date");

const displayQueryPlanSummary = ({ providers, create, destroy }) =>
  console.log(
    `${countOf("resource")(create)} to deploy${pipe(
      destroy,
      switchCase(
        lt(0),
        (count) => ` and ${countOf("resource")(count)} to destroy`,
        ""
      )
    )} on ${countOf("provider")(providers)}`
  );

const planQuery = ({
  mapGloblalNameToResource,
  infra,
  commandOptions = {},
  programOptions = {},
  ws,
}) =>
  tryCatch(
    pipe(
      () => infra,
      setupProviders({
        mapGloblalNameToResource,
        commandOptions,
        programOptions,
      }),
      doPlanQuery({ commandOptions, programOptions }),
      saveToJson({
        ws,
        command: "plan",
        commandOptions,
        programOptions,
      }),
      throwIfError,
      tap(
        pipe(
          tap((result) => {
            assert(result.resultQuery);
          }),
          get("resultQuery"),
          switchCase(
            hasPlans,
            pipe(
              get("results"),
              filterOut(get("error")),
              countDeployResources,
              displayQueryPlanSummary
            ),
            displayQueryNoPlan
          )
        )
      )
    ),
    DisplayAndThrow({ name: "Plan" })
  )();

const commandToFunction = pipe(
  all([pipe(callProp("charAt", 0), toUpperCase), slice(1)]),
  join(""),
  prepend("run")
);

const runAsyncCommandHook = ({ hookType, commandTitle, providerGru }) =>
  pipe(
    tap(() => {
      //logger.debug(`runAsyncCommandHook hookType: ${hookType}`);
      assert(providerGru);
    }),
    all({
      text: pipe(
        () => providerGru,
        callProp("getProviders"),
        all({ providers: identity, verb: commandTitle }),
        displayCommandHeader
      ),
      command:
        () =>
        ({ onStateChange }) =>
          pipe(
            providerGru,
            callProp("getProviders"),
            map(callProp("spinnersStartHook", { onStateChange, hookType })),
            all({
              onStateChange: () => onStateChange,
              functionName: pipe(() => hookType, commandToFunction),
            }),
            providerGru.runCommand
          ),
    }),
    runAsyncCommand,
    throwIfError
  );

const runAsyncCommandHookGlobal = ({ hookType, commandTitle, providerGru }) =>
  pipe(
    tap(() => {
      //logger.debug(`runAsyncCommandHookGlobal hookType: ${hookType}`);
      assert(providerGru);
    }),
    all({
      text: pipe(
        () => providerGru,
        callProp("getProviders"),
        all({ providers: identity, verb: commandTitle }),
        displayCommandHeader
      ),
      command:
        () =>
        ({ onStateChange }) =>
          pipe({ onStateChange, hookType }, providerGru.runCommandGlobal),
    }),
    runAsyncCommand
  )();

// planRunScript
const planRunScript = ({
  infra,
  mapGloblalNameToResource,
  commandOptions = {},
  programOptions = {},
  ws,
}) =>
  tryCatch(
    pipe(
      tap(() => {
        logger.debug("planRunScript");
      }),
      () => infra,
      setupProviders({
        mapGloblalNameToResource,
        commandOptions,
        programOptions,
      }),
      tap((input) => {
        assert(input.providerGru);
      }),
      ({ providerGru }) =>
        switchCase(
          () => commandOptions.onDeployed,
          pipe(
            () => ({}),
            runAsyncCommandHook({
              providerGru,
              hookType: HookType.ON_DEPLOYED,
              commandTitle: `Running OnDeployed`,
            })
          ),
          () => commandOptions.onDeployedGlobal,
          pipe(
            () => ({
              providerGru,
              hookType: HookType.ON_DEPLOYED,
              commandTitle: `Running OnDeployedGlobal`,
            }),
            runAsyncCommandHookGlobal
          ),
          () => commandOptions.onDestroyed,
          pipe(
            () => ({}),
            runAsyncCommandHook({
              providerGru,
              hookType: HookType.ON_DESTROYED,
              commandTitle: `Running OnDestroyed`,
            })
          ),
          () => commandOptions.onDestroyedGlobal,
          pipe(
            () => ({
              providerGru,
              hookType: HookType.ON_DESTROYED,
              commandTitle: `Running OnDestroyedGlobal`,
            }),
            runAsyncCommandHookGlobal
          ),
          pipe(() => ({ code: 422, message: "no command found" }), reject)
        )(),
      saveToJson({
        ws,
        command: "runScript",
        commandOptions,
        programOptions,
      }),
      throwIfError
    ),
    DisplayAndThrow({ name: "Run Script" })
  )();

// Plan Apply

const processNoPlan = () => {
  console.log("Nothing to deploy");
};

const abortDeploy = () => {
  console.log("Deployment aborted");
};

const promptConfirmDeploy = (result) =>
  pipe(
    tap(() => {
      logger.debug("promptConfirmDeploy");
      assert(result.resultQuery.results);
    }),
    () => result,
    get("resultQuery.results"),
    countDeployResources,
    ({ providers, types, create, destroy }) => ({
      type: "confirm",
      message: `Are you sure to deploy ${countOf("resource")(
        create
      )}, ${countOf("type")(types)} on ${countOf("provider")(providers)}${pipe(
        destroy,
        switchCase(
          lt(0),
          (count) => ` and destroy ${countOf("resource")(count)}`,
          ""
        )
      )}?`,
      initial: false,
    }),
    prompt,
    tap((confirmDeploy) => {
      logger.debug(`promptConfirmDeploy ${confirmDeploy}`);
    })
  )();

const displayDeploySuccess = pipe(
  tap((results) => {
    //logger.debug("displayDeploySuccess");
    assert(Array.isArray(results));
  }),
  countDeployResources,
  tap(({ providers, types, create, destroy }) =>
    console.log(
      `${countOf("resource")(create)} deployed${pipe(
        destroy,
        switchCase(
          lt(0),
          (count) => ` and ${countOf("resource")(count)} destroyed`,
          ""
        )
      )} of ${countOf("type")(types)} and ${countOf("provider")(providers)}`
    )
  )
);

const doPlansDeploy =
  ({ commandOptions, programOptions, providerGru, ws }) =>
  ({ resultQuery }) =>
    pipe(
      tap(() => {
        //logger.debug("doPlansDeploy ");
        assert(resultQuery);
      }),
      () => resultQuery,
      ({ results }) => ({
        text: displayCommandHeader({
          providers: providerGru.getProviders(),
          verb: "Deploying",
        }),
        command: ({ onStateChange }) =>
          pipe(
            tap(
              pipe(
                () => results,
                filterOut(get("error")),
                map.series((plan) =>
                  providerGru
                    .getProvider({ providerName: plan.providerName })
                    .spinnersStartDeploy({
                      onStateChange,
                      plan,
                    })
                )
              )
            ),
            () => ({
              onStateChange,
              plan: resultQuery,
              onProviderEnd: ({ provider, error }) =>
                provider.spinnersStopProvider({
                  onStateChange,
                  error,
                }),
            }),
            providerGru.planApply
          )(),
      }),
      runAsyncCommand,
      saveToJson({
        ws,
        command: "apply",
        commandOptions,
        programOptions,
      }),
      tap(() => displayDeploySuccess(resultQuery.results))
    )();

const processDeployPlans = ({ commandOptions, programOptions, providerGru }) =>
  switchCase(
    or(() => commandOptions.force, promptConfirmDeploy),
    doPlansDeploy({ commandOptions, programOptions, providerGru }),
    abortDeploy
  );

const doPlanApply = ({
  ws,
  providerGru,
  commandOptions = {},
  programOptions = {},
}) =>
  pipe(
    () => ({ providerGru }),
    doPlanQuery({ commandOptions, programOptions }),
    assign({
      resultDeploy: pipe(
        switchCase(
          pipe(get("resultQuery"), hasPlans),
          processDeployPlans({
            providerGru,
            commandOptions,
            programOptions,
          }),
          processNoPlan
        )
      ),
    }),
    assign({ error: some(get("error")) }),
    saveToJson({
      ws,
      command: "apply",
      commandOptions,
      programOptions,
    })
  )();

const isMultiProvider = ({ infra }) =>
  pipe(
    tap(() => {
      logger.debug(`isMultiProvider`);
    }),
    () => infra,
    get("stacks"),
    size,
    tap((providerSize) => {
      logger.debug(`isMultiProvider #providers ${providerSize}`);
    }),
    lte(2),
    tap((result) => {
      logger.debug(`isMultiProvider ${result}`);
    })
  )();

const applyNeedsRetry = ({ infra }) =>
  pipe(
    tap((result) => {
      assert(result);
      assert(infra);
      //assert(result.resultDeploy);
      //assert(result.resultDeploy.results);
      //assert(result.resultQuery);
      //assert(result.resultQuery.results);
    }),
    and(
      () => isMultiProvider({ infra }),
      or(
        pipe(
          get("resultDeploy.results"),
          flatMap(get("resultCreate.results")),
          find(eq(get("error.errorClass"), "Dependency")),
          tap((hasError) => {
            logger.info(`has dependency error: ${hasError}`);
          })
        ),
        and(
          pipe(
            get("resultQuery.results"),
            find(eq(get("errorClass"), "Dependency"))
          ),
          not(get("resultDeploy.error"))
        )
      )
    )
  );

const planApply = ({
  ws,
  mapGloblalNameToResource,
  infra,
  commandOptions = {},
  programOptions = {},
}) =>
  tryCatch(
    pipe(
      tap((params) => {
        //assert(ws);
        assert(infra);
      }),
      () => infra,
      setupProviders({
        mapGloblalNameToResource,
        commandOptions,
        programOptions,
      }),
      ({ providerGru }) =>
        pipe(
          //TODO retry up to 3 times when applyNeedsRetry({ infra })
          { ws, providerGru, commandOptions, programOptions },
          doPlanApply,
          tap((result) => {
            assert(result);
          }),
          assign({
            lives: pipe(
              () => infra,
              listDoOk({
                ws,
                mapGloblalNameToResource,
                commandOptions,
                programOptions,
              }),
              get("lives")
            ),
          }),
          assign({
            resultHook: pipe(
              () => ({
                providerGru,
                hookType: HookType.ON_DEPLOYED,
                commandTitle: `Running OnDeployedGlobal`,
              }),
              runAsyncCommandHookGlobal
            ),
          }),
          assign({ error: some(get("error")) }),
          tap((result) => {
            assert(result);
          }),
          throwIfError
        )
    ),
    DisplayAndThrow({ name: "Plan Apply" })
  )();

// Plan Destroy

const processHasNoPlan = () => {
  console.log("No resources to destroy");
};

const countDestroyed = reduce(
  (acc, value) =>
    pipe(
      value,
      tap((value) => {
        assert(value, "value.result");
        assert(Array.isArray(value.plans), "plans");
      }),
      get("plans"),
      all({
        providerDelta: pipe(isNotEmpty, Number),
        resourceCount: size,
        typesCount: pipe(pluck("resource.type"), uniq, size),
      }),
      ({ providerDelta, resourceCount, typesCount }) => ({
        providers: acc.providers + providerDelta,
        types: acc.types + typesCount,
        resources: acc.resources + resourceCount,
      })
    ),
  { providers: 0, types: 0, resources: 0 }
);

const displayDestroySuccess = pipe(
  get("results"),
  pluck("resultDestroy"),
  tap((results) => {
    assert(results);
  }),
  countDestroyed,
  tap(({ providers, types, resources }) =>
    console.log(
      `${countOf("resource")(resources)} destroyed, ${countOf("type")(
        types
      )} on ${countOf("provider")(providers)}`
    )
  )
);

const promptConfirmDestroy = (result) =>
  pipe(
    () => result,
    tap((result) => {
      assert(result);
      //logger.debug(`promptConfirmDestroy`);
    }),
    countDestroyed,
    ({ providers, types, resources }) => ({
      type: "confirm",
      message: util.styleText(
        "red",
        `Are you sure to destroy ${countOf("resource")(resources)}, ${countOf(
          "type"
        )(types)} on ${countOf("provider")(providers)}?`
      ),
      initial: false,
    }),
    prompt,
    tap((confirmDestroy) => {
      logger.debug(`promptConfirmDestroy ${confirmDestroy}`);
    })
  )();

const displayDestroyErrors = identity;

const hasPlansToDestroy = pipe(get("plans"), isNotEmpty);

// With the option onlyProvidersWithPlans, the providers without anything to destroy are left out:
// they are not started again, their onDestroyed hooks do not run, and they are not listed at the end.
const selectPlans = ({ onlyProvidersWithPlans }) =>
  when(
    () => onlyProvidersWithPlans,
    evolve({ results: filter(hasPlansToDestroy) })
  );

const selectStacks = ({ commandOptions = {}, resultQueryDestroy }) =>
  when(
    () => commandOptions.onlyProvidersWithPlans,
    evolve({
      stacks: filter(({ provider }) =>
        pipe(
          resultQueryDestroy,
          get("results"),
          filter(hasPlansToDestroy),
          some(eq(get("providerName"), provider.name))
        )
      ),
    })
  );

const doPlansDestroy = ({
  commandOptions,
  programOptions,
  providerGru,
  resultQueryDestroy,
  ws,
}) =>
  pipe(
    tap(() => {
      //logger.debug(`doPlansDestroy`);
      assert(resultQueryDestroy);
      assert(programOptions);
    }),
    all({
      text: pipe(
        () => resultQueryDestroy.results,
        map(({ providerName }) => providerGru.getProvider({ providerName })),
        all({ providers: identity, verb: "Destroying" }),
        displayCommandHeader
      ),
      command:
        () =>
        ({ onStateChange }) =>
          pipe(
            tap(
              pipe(
                () => resultQueryDestroy.results,
                filterOut(get("error")),
                map.series(({ providerName, plans }) =>
                  providerGru
                    .getProvider({ providerName })
                    .spinnersStartDestroy({
                      onStateChange,
                      plans,
                    })
                )
              )
            ),
            () => ({
              onStateChange,
              plan: resultQueryDestroy,
            }),
            providerGru.planDestroy
          )(),
    }),
    runAsyncCommand,
    tap((params) => {
      assert(params);
    }),
    saveToJson({
      ws,
      command: "destroy",
      commandOptions,
      programOptions,
    }),
    tap(switchCase(get("error"), displayDestroyErrors, displayDestroySuccess))
  )();

const processDestroyPlans = ({
  providerGru,
  commandOptions = {},
  programOptions,
  ws,
  resultQueryDestroy,
}) =>
  pipe(
    tap(() => {
      assert(Array.isArray(resultQueryDestroy.results));
      //logger.debug("processDestroyPlans");
    }),
    () => resultQueryDestroy.results,
    switchCase(
      // First, so that it also wins over force
      () => commandOptions.dryRun,
      () => {
        console.log("Dry run: nothing is destroyed");
      },
      or(() => commandOptions.force, promptConfirmDestroy),
      pipe(
        () => ({
          ws,
          commandOptions,
          programOptions,
          providerGru,
          resultQueryDestroy,
        }),
        evolve({
          resultQueryDestroy: selectPlans(commandOptions),
        }),
        doPlansDestroy
      ),
      () => {
        console.log("Abort destroying plan");
      }
    )
  )();

const planDestroy = ({
  infra,
  mapGloblalNameToResource,
  commandOptions,
  programOptions,
  ws,
}) =>
  tryCatch(
    pipe(
      tap((params) => {
        assert(programOptions);
      }),
      () => infra,
      setupProviders({
        mapGloblalNameToResource,
        commandOptions,
        programOptions,
      }),
      ({ providerGru }) =>
        pipe(
          providerGru,
          callProp("getProviders"),
          (providers) => ({
            text: displayCommandHeader({
              providers,
              verb: "Find Deletable",
            }),
            command: ({ onStateChange }) =>
              pipe(
                providers,
                map.series(
                  callProp("spinnersStartDestroyQuery", {
                    onStateChange,
                    options: commandOptions,
                  })
                ),
                all({
                  start: pipe(
                    () => ({ onStateChange }),
                    providerGru.startProvider
                  ),
                }),
                unless(get("start.error"), ({ start }) =>
                  pipe(
                    providerGru.planQueryDestroy({
                      onStateChange,
                      options: commandOptions,
                      // TODO remove
                      providers,
                    }),
                    defaultsDeep({ start })
                  )()
                )
              ),
          }),
          runAsyncCommand,
          tap(
            pipe(
              get("resultQueryDestroy.results"),
              forEach(({ providerName, plans }) =>
                displayPlan({
                  providerName: providerName,
                  newOrUpdate: [],
                  destroy: plans,
                })
              ),
              displayPlanDestroySummary
            )
          ),
          assign({
            resultDestroy: ({ resultQueryDestroy }) =>
              pipe(
                () => resultQueryDestroy,
                get("results"),
                switchCase(
                  find(pipe(get("plans"), isNotEmpty)),
                  pipe(
                    () => ({
                      ws,
                      providerGru,
                      commandOptions,
                      programOptions,
                      resultQueryDestroy,
                    }),
                    processDestroyPlans
                  ),
                  processHasNoPlan
                )
              )(),
          }),
          assign({
            resultHook: pipe(
              () => ({
                providerGru,
                hookType: HookType.ON_DESTROYED,
                commandTitle: `Running OnDestroyedGlobal`,
              }),
              runAsyncCommandHookGlobal
            ),
          }),
          assign({ error: some(get("error")) }),
          // What is left. When nothing was destroyed, the lives of the query are still right.
          assign({
            lives: switchCase(
              pipe(get("resultDestroy"), isEmpty),
              pipe(get("lives"), when(get("results"), filterShow)),
              pipe(
                ({ resultQueryDestroy }) =>
                  pipe(
                    infra,
                    selectStacks({ commandOptions, resultQueryDestroy })
                  ),
                listDoOk({
                  ws,
                  mapGloblalNameToResource,
                  commandOptions,
                  programOptions,
                }),
                tap((result) => {
                  assert(result);
                }),
                get("lives")
              )
            ),
          }),
          saveToJson({
            ws,
            command: "destroy",
            commandOptions,
            programOptions,
          }),
          throwIfError
        )
    ),
    DisplayAndThrow({ name: "Plan Destroy" })
  )();

const countResources = pipe(
  tap((perProviders) => {
    assert(Array.isArray(perProviders));
  }),
  filterOut(get("error")),
  reduce(
    (acc, { results }) => ({
      providers: acc.providers + 1,
      types: acc.types + size(results),
      resources: pipe(
        results,
        reduce((sum, value) => sum + size(value.resources), acc.resources)
      ),
    }),
    { providers: 0, types: 0, resources: 0 }
  )
);

const displayNoList = () => {
  console.log("No live resources to list");
};

const displayListSummaryResults = ({ providers, types, resources }) => {
  console.log(
    `${countOf("resource")(resources)}, ${countOf("type")(types)}, ${countOf(
      "provider"
    )(providers)}`
  );
};
const doGraphLive =
  ({ providerGru, commandOptions, programOptions = {} }) =>
  (lives) =>
    tap.if(
      () => commandOptions.graph,
      pipe(
        () => ({ lives: lives.results, options: commandOptions }),
        providerGru.buildGraphLive,
        graphToSvg({ commandOptions, programOptions })
      )
    )();

const filterShow = pipe(
  tap(({ results }) => {
    assert(results);
  }),
  evolve({
    results: map(
      evolve({
        results: pipe(
          map(
            assign({
              resources: ({ providerName, resources, type, error }) =>
                pipe(() => resources, filter(get("show")))(),
            })
          ),
          filter(or(get("error"), pipe(get("resources"), isNotEmpty)))
        ),
      })
    ),
  })
);

const displayLives = (lives) =>
  pipe(
    tap(() => {
      assert(lives);
      // logger.info(`displayLive`);
    }),
    () => lives,
    get("results"),
    tap((results) => {
      assert(results);
    }),
    forEach(({ results, providerName }) => {
      displayLive({ providerName, resources: results });
    })
  )();

const displayListResult = pipe(
  get("results"),
  tap((results) => {
    assert(results);
  }),
  switchCase(
    pipe(countResources, eq(get("resources"), 0)),
    displayNoList,
    pipe(tap(displayListSummary), countResources, displayListSummaryResults)
  )
);

const listDoOk = ({
  mapGloblalNameToResource,
  commandOptions,
  programOptions,
  ws,
}) =>
  pipe(
    tap((infra) => {
      assert(infra);
    }),
    setupProviders({
      mapGloblalNameToResource,
      commandOptions,
      programOptions,
    }),
    ({ providerGru }) =>
      pipe(
        providerGru,
        callProp("getProviders"),
        (providers) =>
          pipe(
            all({
              ws,
              text: pipe(
                () => ({
                  providers,
                  verb: "Listing",
                }),
                displayCommandHeader
              ),
              command:
                () =>
                ({ onStateChange }) =>
                  pipe(
                    providers,
                    map.series(
                      callProp("spinnersStartListLives", {
                        onStateChange,
                        options: commandOptions,
                      })
                    ),
                    all({
                      start: pipe(
                        () => ({ onStateChange }),
                        providerGru.startProvider
                      ),
                    }),
                    unless(get("start.error"), ({ start }) =>
                      pipe(
                        () => providers,
                        all({
                          lives: pipe(
                            providerGru.listLives({
                              onStateChange,
                              onProviderEnd: ({ provider, error }) =>
                                provider.spinnersStopProvider({
                                  onStateChange,
                                  error,
                                }),
                              options: commandOptions,
                            }),
                            tap(
                              doGraphLive({
                                providerGru,
                                commandOptions,
                                programOptions,
                              })
                            ),
                            filterShow,
                            tap(displayLives),
                            tap(displayListResult)
                          ),
                        }),
                        defaultsDeep({ start })
                      )()
                    )
                  ),
            }),
            runAsyncCommand
          )(),
        tap((lives) => {
          assert(lives);
        }),
        assign({ error: some(get("error")) }),
        // saveToJson({
        //   ws,
        //   command: "list",
        //   commandOptions,
        //   programOptions,
        // }),
        throwIfError
      )
  );

const readWithEncoding = (encoding) => (filename) =>
  fs.readFile(filename, encoding);

const listFromInventory = ({
  mapGloblalNameToResource,
  commandOptions,
  programOptions,
}) =>
  pipe(
    tap((infra) => {
      assert(infra);
    }),
    setupProviders({
      mapGloblalNameToResource,
      commandOptions,
      programOptions,
    }),
    ({ providerGru }) =>
      pipe(
        () =>
          path.resolve(
            programOptions.workingDirectory ?? process.cwd(),
            commandOptions.json ?? "artifacts/inventory.json"
          ),
        readWithEncoding("utf-8"),
        JSON.parse,
        get("result.lives"),
        tap((lives) => {
          assert(lives, "no result.lives in inventory");
          assert(lives.results, "no result.lives.results in inventory");
        }),
        tap(
          doGraphLive({
            providerGru,
            commandOptions,
            programOptions,
          })
        ),
        filterShow,
        tap(displayLives),
        tap(displayListResult),
        (lives) => ({ error: false, lives })
      )()
  );

//List all
const list = ({
  mapGloblalNameToResource,
  infra,
  commandOptions = {},
  programOptions = {},
  ws,
}) =>
  pipe(
    () => infra,
    tryCatch(
      switchCase(
        eq(commandOptions.inventoryFetch, false),
        listFromInventory({
          mapGloblalNameToResource,
          commandOptions,
          programOptions,
        }),
        pipe(
          listDoOk({
            ws,
            mapGloblalNameToResource,
            commandOptions,
            programOptions,
          }),
          saveToJson({
            ws,
            command: "list",
            commandOptions,
            programOptions,
          })
        )
      ),
      DisplayAndThrow({ name: "List" })
    )
  )();

//Output
const OutputDoOk = ({
  mapGloblalNameToResource,
  commandOptions,
  programOptions,
}) =>
  pipe(
    tap(() => {
      logger.info(`output`);
    }),
    setupProviders({
      mapGloblalNameToResource,
      commandOptions,
      programOptions,
    }),
    ({ providerGru }) =>
      pipe(
        () => providerGru.getProviders(),
        tap((providers) => {
          logger.debug(`output #providers ${providers.length}`);
        }),
        // TODO try catch
        // TODO use Lister
        map((provider) =>
          pipe(
            provider,
            callProp("start"),
            //TODO group is optional
            () => ({
              uri: `${provider.name}::${commandOptions.group}::${commandOptions.type}::${commandOptions.name}`,
              providerName: provider.name,
              ...commandOptions,
            }),
            provider.getResource
          )
        ),
        filter(identity),
        switchCase(
          isEmpty,
          pipe(
            () => ({
              message: `Cannot find resource: '${commandOptions.type}::${commandOptions.name}'`,
            }),
            reject
          ),
          gt(size, 1),
          pipe(
            () => ({
              message: `resource: '${commandOptions.name}' found in multiple providers, use the --provider option`,
            }),
            reject
          ),
          first
        ),
        tap((resource) => {
          assert(resource);
          logger.debug(`output resource: ${resource.toString()}`);
        }),
        callProp("getLive"),
        tap((live) => {
          logger.debug(`output live: ${live}`);
        }),
        get(commandOptions.field),
        tap((result) => {
          logger.info(`output result: ${result}`);
          console.log(result);
        })
      )()
  );

const output = ({
  mapGloblalNameToResource,
  infra,
  commandOptions = {},
  programOptions = {},
}) =>
  pipe(
    infra,
    tryCatch(
      OutputDoOk({ mapGloblalNameToResource, commandOptions, programOptions }),
      DisplayAndThrow({ name: "Output" })
    )
  );

//Init
const DoCommand = ({
  mapGloblalNameToResource,
  commandOptions,
  programOptions,
  command,
}) =>
  pipe(
    setupProviders({
      mapGloblalNameToResource,
      commandOptions,
      programOptions,
    }),
    ({ providerGru }) => providerGru.getProviders(),

    map.pool(
      1,
      tryCatch(
        pipe(callProp(command, { options: commandOptions, programOptions })),
        (error, provider) => ({ error, provider: provider.toString() })
      )
    ),
    all({
      error: some(get("error")),
      results: identity,
      command: () => command,
    }),
    when(get("error"), reject)
  );

const information = ({
  mapGloblalNameToResource,
  infra,
  commandOptions = {},
  programOptions,
}) =>
  tryCatch(
    pipe(
      tap(() => {
        logger.debug(
          `info ${JSON.stringify({ commandOptions, programOptions })}`
        );
      }),
      () => infra,
      setupProviders({ mapGloblalNameToResource, commandOptions }),
      ({ providerGru }) =>
        providerGru.runCommand({
          functionName: "info",
          commandOptions,
          programOptions,
        }),
      tap((info) => {
        console.log(YAML.stringify(util.inspect(info.results, { depth: 8 })));
      })
    ),
    DisplayAndThrow({ name: "info" })
  )();

const init = ({
  mapGloblalNameToResource,
  infra,
  commandOptions = {},
  programOptions = {},
}) =>
  pipe(
    infra,
    tryCatch(
      DoCommand({
        mapGloblalNameToResource,
        commandOptions,
        programOptions,
        command: "init",
      }),
      DisplayAndThrow({ name: "Init" })
    )
  );

const unInit = ({
  mapGloblalNameToResource,
  infra,
  commandOptions = {},
  programOptions = {},
}) =>
  pipe(
    infra,
    tryCatch(
      DoCommand({
        mapGloblalNameToResource,
        commandOptions,
        programOptions,
        command: "unInit",
      }),
      DisplayAndThrow({ name: "UnInit" })
    )
  );

const graphTarget = ({
  infra,
  mapGloblalNameToResource,
  config,
  commandOptions,
  programOptions,
}) =>
  tryCatch(
    pipe(
      () => infra,
      setupProviders({ mapGloblalNameToResource, commandOptions }),
      tap((input) => {
        //logger.debug(`graphTarget`);
        assert(input.providerGru);
      }),
      ({ providerGru }) =>
        pipe(
          () => ({ onStateChange: identity, offline: true }),
          providerGru.startProvider,
          // A stack which cannot start must not overwrite its diagram
          throwIfError,
          () => ({ options: commandOptions }),
          providerGru.buildGraphTarget
        )(),
      // TODO add title from config.projectName
      graphToSvg({ commandOptions, programOptions })
    ),
    DisplayAndThrow({ name: "graphTarget" })
  )();

const price = ({
  mapGloblalNameToResource,
  infra,
  commandOptions = {},
  programOptions,
  ws,
}) =>
  tryCatch(
    pipe(
      () => infra,
      setupProviders({ mapGloblalNameToResource, commandOptions }),
      ({ providerGru }) =>
        pipe(
          () => ({ onStateChange: identity, offline: true }),
          providerGru.startProvider,
          throwIfError,
          providerGru.getCosts
        )(),
      tap(displayPrices),
      objOf("results"),
      saveToJson({ ws, command: "price", commandOptions, programOptions })
    ),
    DisplayAndThrow({ name: "price" })
  )();

const graphTree = ({
  mapGloblalNameToResource,
  infra,
  commandOptions = {},
  programOptions,
}) =>
  tryCatch(
    pipe(
      () => infra,
      setupProviders({ mapGloblalNameToResource, commandOptions }),
      tap((input) => {
        logger.debug(`graphTree ${JSON.stringify(commandOptions)}`);
        assert(input.providerGru);
        //assert(config);
      }),
      ({ providerGru }) =>
        pipe(
          () => ({ onStateChange: identity, offline: true }),
          providerGru.startProvider,
          // A stack which cannot start must not overwrite its mind map
          throwIfError,
          () => ({ options: commandOptions }),
          providerGru.buildGraphTree
        )(),
      mindmapToSvg({ commandOptions, programOptions })
    ),
    DisplayAndThrow({ name: "tree" })
  )();

const genCode = ({
  infra,
  mapGloblalNameToResource,
  commandOptions = {},
  programOptions,
}) =>
  tryCatch(
    pipe(
      tap(() => {
        logger.debug(
          `genCode ${JSON.stringify({ commandOptions, programOptions })}`
        );
      }),
      () => infra,
      setupProviders({ mapGloblalNameToResource, commandOptions }),
      ({ providerGru }) =>
        pipe(
          () => ({ onStateChange: identity }),
          providerGru.startProvider,
          //TODO handle error
          //TODO only if --no-fetch-inventory
          () => ({ commandOptions, programOptions }),
          providerGru.generateCode
        )(),
      throwIfError
    ),
    DisplayAndThrow({ name: "genCode" })
  )();

const projectNameDefault = ({ programOptions }) =>
  tryCatch(
    pipe(
      () => path.resolve(programOptions.workingDirectory, "package.json"),
      readWithEncoding("utf-8"),
      JSON.parse,
      get("name")
    ),
    (error) =>
      pipe(
        tap(() => {
          assert(error);
        }),
        () => "GruCloud Project"
      )()
  )();

const projectIdDefault = ({ programOptions, stage }) =>
  tryCatch(
    pipe(
      () => ({ baseDir: programOptions.workingDirectory, stage }),
      ConfigLoader,
      (makeConfig) => makeConfig({ stage }),
      get("projectId")
    ),
    () => undefined
  )();

export const Cli = ({
  programOptions = {},
  createStack,
  createResources,
  config,
  configs = [],
  stage,
  promptsInject,
  mapGloblalNameToResource = new Map(),
  ws,
} = {}) =>
  pipe(
    tap(() => {
      //logger.debug(`Cli ${JSON.stringify({ programOptions, stage })}`);
      assert(isFunction(createStack), "createStack must be a function");
      assert(
        pipe(config, switchCase(identity, isFunction, true)),
        "config must be a function"
      );
    }),
    () => promptsInject,
    tap.if(isNotEmpty, () => {
      injectAnswers(promptsInject);
    }),
    all({
      programOptions: pipe(
        () => programOptions,
        defaultsDeep({ workingDirectory: process.cwd() })
      ),
    }),
    tap(
      pipe(
        ({ programOptions }) => ({
          configDir: programOptions.workingDirectory,
        }),
        envLoader
      )
    ),
    assign({
      infra: pipe(
        ({ programOptions }) => ({
          // TODO remove later on
          createProvider: createProviderMaker({
            createResources,
            programOptions,
            config,
            configs,
            stage,
            mapGloblalNameToResource,
          }),
        }),
        createStack,
        unless(get("stacks"), ({ hookGlobal, ...stack }) => ({
          hookGlobal,
          stacks: [{ ...stack }],
        })),
        evolve({
          stacks: map(
            when(
              get("providerFactory"),
              pipe(
                assign({
                  provider: ({ providerFactory, ...other }) =>
                    pipe(() =>
                      createProviderMaker({
                        createResources,
                        programOptions,
                        config,
                        configs,
                        stage,
                        mapGloblalNameToResource,
                      })(providerFactory, other)
                    )(),
                })
              )
            )
          ),
        })
      ),
    }),
    tap.if(not(get("infra")), () =>
      Promise.reject(Error("no infra provided in createStack"))
    ),
    ({ infra, programOptions }) => ({
      list: ({ commandOptions, programOptions: programOptionsUser = {} }) =>
        pipe(
          all({
            ws,
            infra,
            mapGloblalNameToResource,
            programOptions: pipe(
              () => programOptionsUser,
              defaultsDeep(programOptions)
            ),
            commandOptions: pipe(
              () => commandOptions,
              defaultsDeep({
                title: defaultTitle(programOptions),
                svgFile: path.resolve(
                  programOptions.workingDirectory,
                  "artifacts/diagram-live.svg"
                ),
              })
            ),
          }),
          list
        )(),
      planApply: ({ commandOptions } = {}) =>
        pipe(
          () => ({
            ws,
            mapGloblalNameToResource,
            infra,
            programOptions,
            commandOptions,
          }),
          planApply
        )(),
      planQuery: ({ commandOptions } = {}) =>
        pipe(
          () => ({
            ws,
            mapGloblalNameToResource,
            infra,
            programOptions,
            commandOptions,
          }),
          planQuery
        )(),
      price: ({ commandOptions } = {}) =>
        pipe(
          () => ({
            ws,
            mapGloblalNameToResource,
            infra,
            programOptions,
            commandOptions,
          }),
          price
        )(),
      planDestroy: ({ commandOptions } = {}) =>
        pipe(
          () => ({
            ws,
            mapGloblalNameToResource,
            infra,
            programOptions,
            commandOptions,
          }),
          planDestroy
        )(),
      planRunScript: ({ commandOptions } = {}) =>
        pipe(
          () => ({
            ws,
            mapGloblalNameToResource,
            infra,
            programOptions,
            commandOptions,
          }),
          planRunScript
        )(),
      info: ({ commandOptions } = {}) =>
        pipe(
          () => ({
            ws,
            mapGloblalNameToResource,
            infra,
            programOptions,
            commandOptions,
          }),
          information
        )(),
      init: ({ commandOptions } = {}) =>
        pipe(
          () => ({
            ws,
            mapGloblalNameToResource,
            infra,
            programOptions,
            commandOptions,
          }),
          init
        )(),
      unInit: ({ commandOptions } = {}) =>
        pipe(
          () => ({
            ws,
            mapGloblalNameToResource,
            infra,
            programOptions,
            commandOptions,
          }),
          unInit
        )(),
      output: ({ commandOptions } = {}) =>
        pipe(
          () => ({
            ws,
            mapGloblalNameToResource,
            infra,
            programOptions,
            commandOptions,
          }),
          output
        )(),
      graphTree: ({
        ws,
        commandOptions,
        programOptions: programOptionsUser = {},
      } = {}) =>
        pipe(
          all({
            infra,
            mapGloblalNameToResource,
            ws,
            programOptions: pipe(
              () => programOptionsUser,
              defaultsDeep(programOptions)
            ),
            commandOptions: pipe(
              () => commandOptions,
              defaultsDeep({
                svgFile: "artifacts/resources-mindmap.svg",
                title: defaultTitle(programOptions),
              })
            ),
          }),
          graphTree
        )(),
      graphTarget: ({
        ws,
        commandOptions,
        programOptions: programOptionsUser = {},
      } = {}) =>
        pipe(
          all({
            infra,
            mapGloblalNameToResource,
            programOptions: pipe(
              () => programOptionsUser,
              defaultsDeep(programOptions)
            ),
            commandOptions: pipe(
              () => commandOptions,
              defaultsDeep({
                title: defaultTitle(programOptions),
                svgFile: path.resolve(
                  programOptions.workingDirectory,
                  "artifacts/diagram-target.svg"
                ),
              })
            ),
          }),
          graphTarget
        )(),
      genCode: ({ commandOptions } = {}) =>
        pipe(
          all({
            projectName: pipe(() => ({ programOptions }), projectNameDefault),
            projectId: pipe(
              () => ({ programOptions, stage }),
              projectIdDefault
            ),
          }),
          (projectDefaults) =>
            pipe(commandOptions, defaultsDeep(projectDefaults)),
          defaultsDeep({
            outputDir: path.resolve(
              programOptions.workingDirectory,
              "artifacts"
            ),
            outputFile: "resources",
            outputConfig: path.resolve(
              programOptions.workingDirectory,
              "artifacts/config.js"
            ),
            outputEnv: path.resolve(
              programOptions.workingDirectory,
              "default.env"
            ),
            all: true,
            inventoryFetch: true,
          }),
          (commandOptions) => ({
            infra,
            mapGloblalNameToResource,
            programOptions,
            commandOptions,
            ws,
          }),
          tap.if(get("commandOptions.inventoryFetch"), list),
          genCode
        )(),
    })
  )();
