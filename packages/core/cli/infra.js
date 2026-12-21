import { createRequire } from "node:module";
import assert from "assert";
import path from "path";
import { access } from "fs/promises";
import {
  append,
  filter,
  identity,
  isEmpty,
  isFunction,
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
      () => {
        throw Error(
          "createResources should be a function or an array of function"
        );
      }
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

const createStackFromFile = ({ infraFileName }) => {
  const InfraCode = require(infraFileName);
  if (!InfraCode.createStack) {
    throw { code: 400, message: `no createStack provided` };
  }
  return InfraCode.createStack;
};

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
    unless(fileExists, () => {
      const message = `Cannot open file ${fileName}`;
      console.log(message);
      throw { code: 422, message };
    })
  );

const requireConfig = async ({ fileName, stage }) => {
  if (!fileName) {
    //return ConfigLoader({ stage });
    return;
  }
  await checkFileExist({ fileName });

  const configFileNameFull = path.resolve(process.cwd(), fileName);
  await checkFileExist({ fileName: configFileNameFull });
  const config = require(configFileNameFull);
  // An ES module exports its config as default.
  return config.default ?? config;
};

const requireResources = async ({ fileName }) => {
  if (!fileName) {
    return;
  }
  await checkFileExist({ fileName });

  const resourceNameFull = path.resolve(process.cwd(), fileName);
  await checkFileExist({ fileName: resourceNameFull });
  const resources = require(resourceNameFull);
  assert(resources.createResources);
  return resources.createResources;
};
export const createInfra =
  ({ commandOptions, programOptions }) =>
  async ({ infraFileName, configFileName, stage = "dev" }) => {
    assert(programOptions);
    const infraFileNameFull = resolveFilename({
      fileName: infraFileName,
      defaultName: "iac.js",
    });
    await checkFileExist({ fileName: infraFileNameFull });

    const config = await requireConfig({ fileName: configFileName, stage });
    return {
      config,
      stage,
      createResources: await requireResources({
        fileName: programOptions.resource,
      }),
      createStack: createStackFromFile({ infraFileName: infraFileNameFull }),
    };
  };

export { createProviderMaker };
