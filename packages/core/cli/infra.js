import { createRequire } from "node:module";
import assert from "assert";
import path from "path";
import { access } from "fs/promises";
import {
  append,
  assign,
  filter,
  get,
  identity,
  isEmpty,
  isFunction,
  objOf,
  or,
  pipe,
  switchCase,
  tap,
  tryCatch,
  unless,
  when,
} from "riocuru";
const require = createRequire(import.meta.url);
const buildCreateResources = ({ createResources, createResourcesUpdate }) =>
  pipe(
    () => createResources,
    switchCase(
      Array.isArray,
      identity,
      isFunction,
      (createResources) => [createResources],
      pipe(
        () => "createResources should be a function or an array of function",
        Error,
        (error) => Promise.reject(error)
      )
    ),
    when(() => createResourcesUpdate, append(createResourcesUpdate))
  )();

const createProviderMaker =
  ({
    programOptions,
    stage,
    config: configOverride,
    configs: configsOverride = [],
    createResources: createResourcesUpdate,
    mapGloblalNameToResource,
  }) =>
  // eslint-disable-next-line riocuru/no-multiple-params
  (
    provider,
    {
      createResources,
      config: configUser,
      configs: configsUser = [],
      ...otherProps
    } = {}
  ) =>
    pipe(
      tap(() => {
        assert(isFunction(provider), "provider must be a function");
        assert(
          pipe(createResources, or(isFunction, Array.isArray)),
          "createResources must be a function or an array of functions"
        );
      }),
      () => [configOverride, ...configsOverride, configUser, ...configsUser],
      // isEmpty does not work with function
      filter(identity),
      (configs) => ({
        configs,
        programOptions,
        stage,
        createResources: buildCreateResources({
          createResources,
          createResourcesUpdate,
        }),
        mapGloblalNameToResource,
        ...otherProps,
      }),
      provider
    )();

const createStackFromFile = ({ infraFileName }) =>
  pipe(
    () => require(infraFileName),
    get("createStack"),
    unless(
      identity,
      pipe(
        () => ({ code: 400, message: `no createStack provided` }),
        (error) => Promise.reject(error)
      )
    )
  )();

const resolveFilename = ({ fileName, defaultName }) =>
  pipe(
    fileName,
    when(isEmpty, () => defaultName),
    (name) => path.resolve(process.cwd(), name)
  );

const fileExists = tryCatch(
  pipe(access, () => true),
  () => false
);

const checkFileExist = ({ fileName }) =>
  pipe(
    fileName,
    unless(
      fileExists,
      pipe(
        () => `Cannot open file ${fileName}`,
        tap((message) => {
          console.log(message);
        }),
        (message) => ({ code: 422, message }),
        (error) => Promise.reject(error)
      )
    )
  );

const requireConfig = ({ fileName, stage }) =>
  when(
    () => fileName,
    pipe(
      () => ({ fileName }),
      checkFileExist,
      () => path.resolve(process.cwd(), fileName),
      tap(pipe(objOf("fileName"), checkFileExist)),
      require,
      // An ES module exports its config as default.
      (config) => config.default ?? config
    )
  )();

const requireResources = ({ fileName }) =>
  when(
    () => fileName,
    pipe(
      () => ({ fileName }),
      checkFileExist,
      () => path.resolve(process.cwd(), fileName),
      tap(pipe(objOf("fileName"), checkFileExist)),
      require,
      tap((resources) => {
        assert(resources.createResources);
      }),
      get("createResources")
    )
  )();
export const createInfra =
  ({ commandOptions, programOptions }) =>
  ({ infraFileName, configFileName, stage = "dev" }) =>
    pipe(
      tap(() => {
        assert(programOptions);
      }),
      () => ({
        fileName: infraFileName,
        defaultName: "iac.js",
      }),
      resolveFilename,
      tap(pipe(objOf("fileName"), checkFileExist)),
      (infraFileNameFull) =>
        pipe(
          () => ({ stage }),
          assign({
            config: pipe(
              () => ({ fileName: configFileName, stage }),
              requireConfig
            ),
          }),
          assign({
            createResources: pipe(
              () => ({ fileName: programOptions.resource }),
              requireResources
            ),
          }),
          assign({
            createStack: pipe(
              () => ({ infraFileName: infraFileNameFull }),
              createStackFromFile
            ),
          })
        )()
    )();

export { createProviderMaker };
