import Spinnies from "spinnies";
import assert from "assert";
import { outputFile } from "../utils/outputFile.js";
import path from "path";
import {
  all,
  assign,
  callProp,
  eq,
  filter,
  filterOut,
  get,
  identity,
  isEmpty,
  last,
  not,
  or,
  pipe,
  pluck,
  some,
  switchCase,
  tap,
  tryCatch,
  unless,
  when,
} from "riocuru";
import createLogger from "../logger.js";
import { tos } from "../tos.js";
import { ProviderGru } from "../ProviderGru.js";
const logger = createLogger({ prefix: "CliUtils" });

const frames = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];

const spinner = { interval: 300, frames };

const createOnDoneDefault =
  ({ spinnies, uri, displayText }) =>
  ({ state, spinnerMap }) => {
    // logger.debug(
    //   `onDoneDefault: uri: ${uri} `,
    //   JSON.stringify(spinnies.spinners.mock)
    // );

    spinnies.update(uri, {
      text: displayText(state),
      status: "succeed",
    });

    spinnerMap.delete(uri);
  };

const createOnErrorDefault =
  ({ uri }) =>
  ({ spinnerMap }) => {
    logger.debug(`onErrorDefault: delete uri: ${uri} `);
    spinnerMap.delete(uri);
  };

const createOnStateChange =
  ({ ws, spinnies, spinnerList, spinnerMap }) =>
  ({ context, nextState, error = {}, indent }) =>
    pipe(
      tap(() => {
        ws?.send(
          JSON.stringify({
            command: "logs",
            data: { context, nextState, error },
          })
        );
        assert(context, "onStateChange: missing context");
        assert(
          context.displayText,
          "onStateChange: missing context displayText"
        );
        assert(context.uri, "onStateChange: missing context uri");
      }),
      () => ({
        uri: context.uri,
        displayText: context.displayText,
        onDone:
          context.onDone ??
          createOnDoneDefault({
            spinnies,
            uri: context.uri,
            displayText: context.displayText,
          }),
        onError: context.onError ?? createOnErrorDefault({ uri: context.uri }),
        hide: context.hide ?? false,
      }),
      ({ uri, displayText, onDone, onError, hide }) =>
        pipe(
          nextState,
          unless(
            () => process.env.CONTINUOUS_INTEGRATION,
            switchCase(
              eq(identity, "WAITING"),
              pipe(
                tap(() => {
                  //logger.debug(`spinnies: create uri: ${uri}`);
                  spinnerList.push(uri);
                  assert(
                    !spinnies.pick(uri),
                    `${uri} already created, list: ${tos(spinnerList)}`
                  );
                  spinnerMap.set(uri, { state: context.state });
                }),
                tap.if(
                  not(() => hide),
                  () => {
                    spinnies.add(uri, {
                      text: displayText(context.state),
                      indent,
                      color: "yellow",
                    });
                  }
                )
              ),
              eq(identity, "RUNNING"),
              pipe(
                () => spinnerMap.get(uri),
                switchCase(
                  not(identity),
                  () => {
                    logger.debug(`event RUNNING but ${uri} was not created`);
                  },
                  tap.if(
                    not(() => hide),
                    (spinner) => {
                      assert(
                        spinnies.pick(uri),
                        `spinnies create in running state: ${uri}, spinnerList: ${spinnerList.join(
                          "\n"
                        )}`
                      );
                      spinnies.update(uri, {
                        text: displayText(spinner.state),
                        color: "cyanBright",
                        status: "spinning",
                      });
                    }
                  )
                )
              ),
              eq(identity, "DONE"),
              tap.if(
                or(
                  () => hide,
                  () => spinnies.pick(uri)
                ),
                pipe(
                  () => spinnerMap.get(uri),
                  switchCase(
                    not(identity),
                    () => {
                      logger.info(
                        `event DONE but ${uri} was not created or is already deleted`
                      );
                    },
                    (spinner) => {
                      onDone({ state: spinner.state, spinnerMap, spinnies });
                    }
                  )
                )
              ),
              eq(identity, "ERROR"),
              pipe(
                tap(() => {
                  logger.error(`spinnies: uri: ${uri} ERROR: ${tos(error)}`);
                }),
                switchCase(
                  () => hide,
                  () => {
                    onError({ state: spinner.state, spinnerMap, spinnies });
                  },
                  pipe(
                    () => spinnies.pick(uri),
                    switchCase(
                      not(identity),
                      () => {
                        logger.error(
                          `ERROR event: ${uri} was not created, error: ${error}`
                        );
                      },
                      pipe(
                        tap(() => {
                          assert(
                            error,
                            `should have set the error, id: ${uri}`
                          );
                        }),
                        () => spinnerMap.get(uri),
                        switchCase(
                          not(identity),
                          () => {
                            logger.error(
                              `spinnies ERROR: uri: ${uri}, error: ${tos(
                                error
                              )}`
                            );
                          },
                          pipe(
                            (spinnerItem) =>
                              `${displayText(spinnerItem.state).padEnd(
                                30,
                                " "
                              )} ${error.Message ?? ""} ${error.message ?? ""}`,
                            tap((textWithError) => {
                              logger.error(textWithError);

                              spinnies.fail(uri, { text: textWithError });
                              onError({
                                state: spinner.state,
                                spinnerMap,
                                spinnies,
                              });
                            })
                          )
                        )
                      )
                    )
                  )
                )
              ),
              () => {
                assert(false, `unknown state ${nextState}`);
              }
            )
          )
        )
    )();

const runAsyncCommand = ({ ws, text, command }) =>
  pipe(
    tap(() => {
      console.log(`${text}`);
      assert(text);
      assert(command);
    }),
    () => ({
      spinnies: new Spinnies({ spinner }),
      spinnerList: [],
      spinnerMap: new Map(),
    }),
    ({ spinnies, spinnerList, spinnerMap }) =>
      tryCatch(
        pipe(
          all({
            onStateChange: pipe(
              () => ({
                ws,
                spinnies,
                spinnerList,
                spinnerMap,
              }),
              createOnStateChange
            ),
          }),
          command,
          tap(() => {
            //logger.debug(`runAsyncCommand end of : ${text}`);
            spinnies.stopAll();
          })
        ),
        pipe(
          tap((error) => {
            spinnies.stopAll();
            logger.info(`runAsyncCommand: error for command: ${text}`);
            logger.debug(error);
          }),
          (error) => Promise.reject(error)
        )
      )()
  )();

const displayProviderList = pipe(
  pluck("name"),
  tap((list) => {
    assert(list[0]);
  }),
  callProp("join", ", ")
);

const filterProvider =
  ({ commandOptions: { provider: providerOptions = [] } }) =>
  ({ provider }) =>
    pipe(
      tap(() => {
        assert(provider);
      }),
      () => provider,
      or(
        () => isEmpty(providerOptions),
        (provider) =>
          pipe(
            providerOptions,
            some((providerName) =>
              new RegExp(`${providerName}`, "i").test(provider.name)
            )
          )
      )
    )();

export const setupProviders =
  ({
    mapGloblalNameToResource,
    commandOptions = {},
    programOptions = {},
  } = {}) =>
  (infra) =>
    pipe(
      tap(() => {
        assert(infra);
        assert(mapGloblalNameToResource);
      }),
      () => infra,
      assign({
        stacks: pipe(
          get("stacks"),
          when(isEmpty, () => [infra]),
          //TODO infra validation, has provider ?
          filterOut(isEmpty),
          filter(filterProvider({ commandOptions })),
          tap.if(isEmpty, () => Promise.reject(Error("no provider provided")))
        ),
      }),
      (infraNew) => ({
        providerGru: ProviderGru({
          mapGloblalNameToResource,
          commandOptions,
          programOptions,
          ...infraNew,
        }),
      })
    )();

export const saveToJson =
  ({ ws, command, commandOptions = {}, programOptions = {} }) =>
  (result) =>
    pipe(
      tap(() => {
        ws?.send(
          JSON.stringify({ command: command, programOptions, data: result })
        );
        assert(programOptions.workingDirectory);
      }),
      () => programOptions,
      get("json", commandOptions.inventory),
      when(
        not(isEmpty),
        pipe(
          (filename) => path.resolve(programOptions.workingDirectory, filename),
          tap((fullPath) => {
            logger.debug(`saveToJson: ${fullPath}`);
          }),
          (fullPath) =>
            outputFile(fullPath)(
              JSON.stringify(
                { command, commandOptions, programOptions, result },
                null,
                4
              )
            )
        )
      ),
      () => result
    )();

export const defaultTitle = pipe(
  tap((programOptions) => {
    assert(programOptions);
  }),
  get("workingDirectory", process.cwd()),
  callProp("split", path.sep),
  last
);

export { runAsyncCommand, displayProviderList, filterProvider };
