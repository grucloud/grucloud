import Spinnies from "spinnies";
import assert from "assert";
import fse from "fs-extra";
import path from "path";
import {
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

const runAsyncCommand = ({ ws, text, command }) => {
  console.log(`${text}`);
  assert(text);
  assert(command);
  const spinnies = new Spinnies({ spinner });
  //logger.debug(`runAsyncCommand: ${JSON.stringify({ text })}`);
  const spinnerList = [];
  const spinnerMap = new Map();

  const onStateChange = ({
    context,
    previousState,
    nextState,
    error = {},
    indent,
    ...other
  }) => {
    ws?.send(
      JSON.stringify({ command: "logs", data: { context, nextState, error } })
    );
    // logger.info(
    //   `onStateChange: ${JSON.stringify({
    //     context,
    //     previousState,
    //     nextState,
    //     //other,
    //   })}`
    // );
    assert(context, "onStateChange: missing context");
    const onDoneDefault = ({ state, spinnerMap }) => {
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

    const onErrorDefault = ({ spinnerMap }) => {
      logger.debug(`onErrorDefault: delete uri: ${uri} `);
      spinnerMap.delete(uri);
    };

    const {
      uri,
      displayText,
      onDone = onDoneDefault,
      onError = onErrorDefault,
      hide = false,
    } = context;

    assert(displayText, "onStateChange: missing context displayText");
    assert(uri, "onStateChange: missing context uri");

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
                  const spinny = spinnies.pick(uri);
                  assert(
                    spinny,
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
                      assert(error, `should have set the error, id: ${uri}`);
                    }),
                    () => spinnerMap.get(uri),
                    switchCase(
                      not(identity),
                      () => {
                        logger.error(
                          `spinnies ERROR: uri: ${uri}, error: ${tos(error)}`
                        );
                      },
                      (spinnerItem) => {
                        const textWithError = `${displayText(
                          spinnerItem.state
                        ).padEnd(30, " ")} ${error.Message ?? ""} ${
                          error.message ?? ""
                        }`;
                        logger.error(textWithError);

                        spinnies.fail(uri, { text: textWithError });
                        onError({ state: spinner.state, spinnerMap, spinnies });
                      }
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
    );
  };

  return tryCatch(
    pipe(
      () => ({ onStateChange }),
      command,
      tap(() => {
        //logger.debug(`runAsyncCommand end of : ${text}`);
        spinnies.stopAll();
      })
    ),
    (error) => {
      spinnies.stopAll();
      logger.info(`runAsyncCommand: error for command: ${text}`);
      logger.debug(error);
      return Promise.reject(error);
    }
  )();
};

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
            fse.outputFile(
              fullPath,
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
