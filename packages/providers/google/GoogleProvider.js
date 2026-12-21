import assert from "node:assert";
import path from "node:path";
import os from "node:os";
import fs from "node:fs/promises";
import {
  assign,
  callProp,
  defaultsDeep,
  filter,
  get,
  identity,
  isEmpty,
  omit,
  pick,
  pipe,
  pluck,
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
}) => ({
  projectId,
  projectName,
  applicationCredentialsFile,
  serviceAccountName,
  hasGCloud: !!gcloudConfig,
  config: pipe(config, omit(["projectName", "projectId", "accessToken"])),
});

export const GoogleProvider = ({
  name = "google",
  config,
  configs = [],
  stage,
  ...other
}) =>
  pipe(
    tap(() => {
      logger.debug(
        `GoogleProvider has GOOGLE_CREDENTIALS ${!!process.env.GOOGLE_CREDENTIALS}`
      );
    }),
    () => ({
      gcloudConfig: getConfig(),
      serviceAccountAccessToken: undefined,
      projectNumber: undefined,
    }),
    assign({
      mergedConfig: (state) =>
        pipe(
          () => [...configs, config],
          filter(identity),
          reduce((acc, config) => pipe(acc, config, defaultsDeep(acc)), {
            stage,
            managedByTag: "-managed-by-gru",
            managedByKey: "gc-managed-by",
            managedByValue: "grucloud",
            accessToken: () => state.serviceAccountAccessToken,
            projectNumber: () => state.projectNumber,
          }),
          defaultsDeep({
            region: process.env.GOOGLE_REGION,
            zone: process.env.GOOGLE_ZONE,
            projectId: process.env.GOOGLE_PROJECT_ID,
          }),
          when(
            () => state.gcloudConfig,
            defaultsDeep(
              pipe(
                () => state.gcloudConfig,
                get("config.properties.compute", {}),
                pick(["region", "zone"]),
                pluck("value"),
                defaultsDeep(config)
              )()
            )
          ),
          defaultsDeep(computeDefault)
        )(),
    }),
    assign({
      projectId: (state) => () => pipe(state, get("mergedConfig.projectId")),
      region: (state) => () => pipe(state, get("mergedConfig.region")),
    }),
    assign({
      projectName: (state) => () =>
        pipe(state, get("mergedConfig.projectName", state.projectId())),
      resolveApplicationCredentialsFile: (state) =>
        switchCase(
          () => state.mergedConfig.credentialFile,
          () => path.resolve(state.mergedConfig.credentialFile),
          () =>
            ApplicationCredentialsFile({
              configDir: state.gcloudConfig?.config?.paths.global_config_dir,
              projectId: state.projectId(),
            })
        ),
    }),
    assign({
      readCredentialsJson: (state) => () =>
        pipe(
          () => process.env.GOOGLE_CREDENTIALS,
          when(
            isEmpty,
            pipe(() =>
              fs.readFile(state.resolveApplicationCredentialsFile(), "utf-8")
            )
          ),
          JSON.parse
        )(),
    }),
    assign({
      // Authorizes once: later starts reuse the token.
      authorizeOnce: (state) =>
        unless(
          () => state.serviceAccountAccessToken,
          pipe(
            () => state.readCredentialsJson(),
            (credentials) =>
              authorize({
                gcloudConfig: state.gcloudConfig,
                projectId: state.projectId(),
                projectName: state.projectName(),
                credentials,
              }),
            tap((accessToken) => {
              state.serviceAccountAccessToken = accessToken;
            })
          )
        ),
    }),
    assign({
      start: (state) => () =>
        pipe(
          state.authorizeOnce,
          tap(() => {
            assert(state.projectId(), "projectId");
          }),
          () => ({
            baseURL: `https://cloudresourcemanager.googleapis.com/v1/projects/${state.projectId()}`,
            onHeaders: () => ({
              Authorization: `Bearer ${state.serviceAccountAccessToken}`,
            }),
          }),
          AxiosMaker,
          callProp("get", "/"),
          get("data"),
          tap(({ projectNumber }) => {
            logger.debug(`started`);
            state.projectNumber = projectNumber;
          })
        )(),
    }),
    (state) =>
      CoreProvider({
        ...other,
        type: "google",
        name,
        makeConfig: () => state.mergedConfig,
        fnSpecs,
        start: state.start,
        info: ({ options } = {}) =>
          info({
            options,
            config: state.mergedConfig,
            gcloudConfig: state.gcloudConfig,
            projectName: state.projectName(),
            projectId: state.projectId(),
            applicationCredentialsFile:
              state.resolveApplicationCredentialsFile(),
            serviceAccountName: ServiceAccountName,
          }),
        init: ({ options, programOptions } = {}) =>
          init({
            options,
            programOptions,
            gcloudConfig: state.gcloudConfig,
            region: state.region(),
            projectName: state.projectName(),
            projectId: state.projectId(),
            applicationCredentialsFile:
              state.resolveApplicationCredentialsFile(),
            serviceAccountName: ServiceAccountName,
          }),
        unInit: ({ options } = {}) =>
          unInit({
            options,
            gcloudConfig: state.gcloudConfig,
            projectName: state.projectName(),
            projectId: state.projectId(),
            applicationCredentialsFile:
              state.resolveApplicationCredentialsFile(),
            serviceAccountName: ServiceAccountName,
          }),
        generateCode: ({ commandOptions, programOptions, providers }) =>
          generateCode({
            providers,
            providerName: name,
            providerConfig: state.mergedConfig,
            specs: fnSpecs(state.mergedConfig),
            commandOptions,
            programOptions,
          }),
      })
  )();
