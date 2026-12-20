import assert from "node:assert";
import path from "node:path";
import os from "node:os";
import fs from "node:fs/promises";
import {
  defaultsDeep,
  filter,
  get,
  isEmpty,
  map,
  omit,
  pick,
  pipe,
  reduce,
  switchCase,
  tap,
  unless,
  when,
} from "riocuru";

import CoreProvider from "@grucloud/core/CoreProvider.js";
import AxiosMaker from "@grucloud/core/AxiosMaker.js";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "GoogleProvider" });

import { init, unInit } from "./GoogleInit.js";
import { runGCloudCommand } from "./GoogleCommon.js";
import { authorize } from "./GoogleAuthorize.js";

import { generateCode } from "./Gcp2gc.js";

const computeDefault = {
  region: "europe-west4",
  zone: "europe-west4-a",
};
import { fnSpecs } from "./GoogleSpec.js";

const ServiceAccountName = "grucloud";

const ApplicationCredentialsFile = pipe(
  tap(({ projectId }) => {
    assert(projectId);
  }),
  ({ configDir = path.resolve(os.homedir(), ".config/gcloud"), projectId }) =>
    path.resolve(configDir, `${projectId}.json`)
);

const getConfig = () =>
  runGCloudCommand({ command: "gcloud info --format json" });

const info = ({
  config,
  gcloudConfig,
  projectId,
  projectName,
  applicationCredentialsFile,
  serviceAccountName,
}) => {
  return {
    projectId,
    projectName,
    applicationCredentialsFile,
    serviceAccountName,
    hasGCloud: !!gcloudConfig,
    config: omit(["projectName", "projectId", "accessToken"])(config),
  };
};

export const GoogleProvider = ({
  name = "google",
  config,
  configs = [],
  stage,
  ...other
}) => {
  logger.debug(
    `GoogleProvider has GOOGLE_CREDENTIALS ${!!process.env.GOOGLE_CREDENTIALS}`
  );
  const gcloudConfig = getConfig();

  const mergeConfig = ({ config, configs }) =>
    pipe(
      () => [...configs, config],
      filter((x) => x),
      reduce((acc, config) => defaultsDeep(acc)(config(acc)), {
        stage,
        managedByTag: "-managed-by-gru",
        managedByKey: "gc-managed-by",
        managedByValue: "grucloud",
        accessToken: () => serviceAccountAccessToken,
        projectNumber: () => _projectNumber,
      }),
      defaultsDeep({
        region: process.env.GOOGLE_REGION,
        zone: process.env.GOOGLE_ZONE,
        projectId: process.env.GOOGLE_PROJECT_ID,
      }),
      when(
        () => gcloudConfig,
        defaultsDeep(
          pipe(
            () => gcloudConfig,
            get("config.properties.compute", {}),
            pick(["region", "zone"]),
            map(get("value")),
            defaultsDeep(config)
          )()
        )
      ),
      defaultsDeep(computeDefault)
    )();

  const mergedConfig = mergeConfig({ config, configs });

  const projectId = pipe(() => mergedConfig, get("projectId"));
  const projectName = () => get("projectName", projectId())(mergedConfig);
  const region = () => get("region")(mergedConfig);

  const resolveApplicationCredentialsFile = switchCase(
    () => mergedConfig.credentialFile,
    () => path.resolve(mergedConfig.credentialFile),
    () =>
      ApplicationCredentialsFile({
        configDir: gcloudConfig?.config?.paths.global_config_dir,
        projectId: projectId(),
      })
  );

  const readCredentialsJson = () =>
    pipe(
      () => process.env.GOOGLE_CREDENTIALS,
      when(
        isEmpty,
        pipe(() => fs.readFile(resolveApplicationCredentialsFile(), "utf-8"))
      ),
      JSON.parse
    )();

  let serviceAccountAccessToken;
  let _projectNumber;

  // Authorizes once: later starts reuse the token.
  const authorizeOnce = unless(
    () => serviceAccountAccessToken,
    pipe(
      () => readCredentialsJson(),
      (credentials) =>
        authorize({
          gcloudConfig,
          projectId: projectId(),
          projectName: projectName(),
          credentials,
        }),
      (accessToken) => {
        serviceAccountAccessToken = accessToken;
      }
    )
  );

  const start = () =>
    pipe(
      authorizeOnce,
      tap((params) => {
        assert(projectId(), "projectId");
      }),
      () => ({
        baseURL: `https://cloudresourcemanager.googleapis.com/v1/projects/${projectId()}`,
        onHeaders: () => ({
          Authorization: `Bearer ${serviceAccountAccessToken}`,
        }),
      }),
      tap((params) => {
        assert(true);
      }),
      AxiosMaker,
      (axiosService) => axiosService.get("/"),
      tap((params) => {
        assert(true);
      }),
      get("data"),
      tap(({ projectNumber }) => {
        logger.debug(`started`);
        _projectNumber = projectNumber;
      })
    )();

  const core = CoreProvider({
    ...other,
    type: "google",
    name,
    makeConfig: () => mergedConfig,
    fnSpecs,
    start,
    info: ({ options } = {}) =>
      info({
        options,
        config: mergedConfig,
        gcloudConfig,
        projectName: projectName(),
        projectId: projectId(),
        applicationCredentialsFile: resolveApplicationCredentialsFile(),
        serviceAccountName: ServiceAccountName,
      }),
    init: ({ options, programOptions } = {}) =>
      init({
        options,
        programOptions,
        gcloudConfig,
        region: region(),
        projectName: projectName(),
        projectId: projectId(),
        applicationCredentialsFile: resolveApplicationCredentialsFile(),
        serviceAccountName: ServiceAccountName,
      }),
    unInit: ({ options } = {}) =>
      unInit({
        options,
        gcloudConfig,
        projectName: projectName(),
        projectId: projectId(),
        applicationCredentialsFile: resolveApplicationCredentialsFile(),
        serviceAccountName: ServiceAccountName,
      }),
    generateCode: ({ commandOptions, programOptions, providers }) =>
      generateCode({
        providers,
        providerName: name,
        providerConfig: mergedConfig,
        specs: fnSpecs(mergedConfig),
        commandOptions,
        programOptions,
      }),
  });

  return core;
};
