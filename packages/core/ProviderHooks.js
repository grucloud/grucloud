import assert from "assert";
import {
  all,
  assign,
  callProp,
  defaultsDeep,
  get,
  identity,
  isFunction,
  map,
  noop,
  not,
  pick,
  pipe,
  some,
  switchCase,
  tap,
  tryCatch,
} from "riocuru";
import createLogger from "./logger.js";
import { tos } from "./tos.js";
import { mapPoolSize, convertError, HookType } from "./Common.js";
import {
  nextStateOnError,
  contextFromHook,
  contextFromHookAction,
} from "./ProviderCommon.js";
const logger = createLogger({ prefix: "ProviderHooks" });

const makeHookAdd =
  ({ hookMap, setHook }) =>
  ({ name, hookInstance }) =>
    pipe(
      tap(() => {
        assert(name);
        assert(hookInstance);
        logger.info(`hookAdd ${name}`);
      }),
      () => hookInstance,
      defaultsDeep({
        name,
        onDeployed: {
          init: noop,
          cleanUp: noop,
          actions: [],
        },
        onDestroyed: {
          init: noop,
          cleanUp: noop,
          actions: [],
        },
      }),
      tap.if(
        () => hookMap.has(name),
        () => {
          logger.info(`hook ${name} already added`);
        }
      ),
      setHook(name)
    )();

const makeRunScriptCommands =
  ({ providerName }) =>
  ({ onStateChange, hookType, hookName }) =>
    pipe(
      tap((x) => {
        assert(hookType, "hookType");
        assert(hookName, "hookName");
        logger.info(
          `runScriptCommands hookName: ${hookName}, type: ${hookType}`
        );
      }),
      tap(
        pipe(
          all({
            context: pipe(
              () => ({ providerName, hookName, hookType }),
              contextFromHook
            ),
            nextState: "RUNNING",
          }),
          onStateChange
        )
      ),
      tryCatch(
        pipe(
          assign({
            payload: pipe(callProp("init")),
          }),
          ({ actions, payload, cleanUp }) =>
            pipe(
              () => actions,
              map.pool(
                mapPoolSize,
                tryCatch(
                  pipe(
                    tap((action) => {
                      onStateChange({
                        context: contextFromHookAction({
                          providerName,
                          hookType,
                          hookName,
                          name: action.name,
                        }),
                        nextState: "RUNNING",
                      });
                    }),
                    tap((action) => {
                      assert(action.command);
                    }),
                    tap(callProp("command", payload)),
                    tap((action) => {
                      onStateChange({
                        context: contextFromHookAction({
                          providerName,
                          hookType,
                          hookName,
                          name: action.name,
                        }),
                        nextState: "DONE",
                      });
                    })
                  ),
                  (error, action) =>
                    pipe(
                      tap(() => {
                        logger.error(
                          `runScriptCommands ${hookType}, error for ${action.name}`
                        );
                        logger.error(tos(error));
                        pipe(
                          error,
                          tap.if(get("stack"), ({ stack }) => {
                            logger.error(stack);
                          })
                        );
                        onStateChange({
                          context: contextFromHookAction({
                            providerName,
                            hookType,
                            hookName,
                            name: action.name,
                          }),
                          nextState: "ERROR",
                          error: convertError({ error }),
                        });
                      }),
                      () => ({
                        error,
                        action: action.name,
                        hookType,
                        hookName,
                        providerName,
                      })
                    )()
                )
              ),
              tap(() => cleanUp(payload))
            )(),
          tap((xx) => {
            logger.debug(
              `runScriptCommands ${tos({ hookName, hookType })} ${tos(xx)}`
            );
          }),
          all({
            results: identity,
            error: some(get("error")),
          }),
          tap((xx) => {
            logger.debug(
              `runScriptCommands ${tos({ hookName, hookType })} ${tos(xx)}`
            );
          }),
          tap(
            pipe(
              ({ error }) => ({
                context: contextFromHook({ providerName, hookName, hookType }),
                nextState: nextStateOnError(error),
              }),
              onStateChange
            )
          ),
          tap((xx) => {
            logger.info(`runScriptCommands DONE ${tos(xx)}`);
          })
        ),
        (error, script) =>
          pipe(
            tap(() => {
              logger.debug(
                `runScriptCommands error: ${hookName}, type: ${hookType}, script ${tos(
                  script
                )}`
              );
              onStateChange({
                context: contextFromHook({ providerName, hookName, hookType }),
                nextState: "ERROR",
                error: error,
              });
            }),
            () => ({
              results: [{ error, hookType, hookName, providerName, script }],
              error: true,
            })
          )()
      )
    );

const makeRunHook =
  ({ getHooks, runScriptCommands }) =>
  ({ onStateChange, hookType, onHook, skip }) =>
    switchCase(
      not(() => skip),
      pipe(
        getHooks,
        tap((hooks) => {
          // logger.debug(
          //   `runHook hookType: ${hookType}, #hooks ${hooks.length}`
          // );
          assert(onStateChange);
          assert(hookType);
          assert(onHook);
        }),
        map((hook) =>
          pipe(
            tap(() => {
              assert(hook.name, "name");
              assert(hook[onHook], `hook[onHook]: ${onHook}`);
              logger.debug(`runHook start ${hook.name}`);
            }),
            () => hook[onHook],
            runScriptCommands({
              onStateChange,
              hookType,
              hookName: hook.name,
            }),
            tap((obj) => {
              logger.info(`runHook ${hookType} stop`);
            })
          )()
        ),
        all({ error: some(get("error")), results: identity })
      ),
      undefined
    )();

const makeRegister =
  ({ getProviderConfig, getProvider, hookAdd }) =>
  ({ resources, hooks = [] }) =>
    pipe(
      () => hooks,
      map((hook) =>
        pipe(
          tap(() => {
            assert(isFunction(hook), "hook must be a function.");
          }),
          all({
            resources,
            config: () => getProviderConfig(),
            provider: () => getProvider(),
          }),
          hook,
          tap((hookInstance) => {
            assert(
              !isFunction(hookInstance),
              "hook instance must be not a function."
            );
          }),
          (hookInstance) =>
            pipe(
              () => hookInstance,
              get("name", "default"),
              (name) => ({ name, hookInstance }),
              hookAdd
            )()
        )()
      )
    )();

const makeRunOn =
  ({ onHook, hookType }) =>
  ({ runHook }) =>
  ({ onStateChange, skip }) =>
    runHook({ onStateChange, skip, onHook, hookType });

// The hooks of a provider: register adds them, runOnDeployed and runOnDestroyed run them.
export const createHooks = pipe(
  pick(["providerName", "getProvider", "getProviderConfig"]),
  assign({ hookMap: () => new Map() }),
  assign({
    getHooks:
      ({ hookMap }) =>
      () =>
        [...hookMap.values()],
    setHook:
      ({ hookMap }) =>
      (name) =>
      (hook) =>
        hookMap.set(name, hook),
    runScriptCommands: makeRunScriptCommands,
  }),
  assign({ hookAdd: makeHookAdd, runHook: makeRunHook }),
  assign({ register: makeRegister }),
  assign({
    runOnDeployed: makeRunOn({
      onHook: "onDeployed",
      hookType: HookType.ON_DEPLOYED,
    }),
    runOnDestroyed: makeRunOn({
      onHook: "onDestroyed",
      hookType: HookType.ON_DESTROYED,
    }),
  }),
  pick(["getHooks", "register", "runOnDeployed", "runOnDestroyed"])
);
