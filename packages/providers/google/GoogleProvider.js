import assert from "node:assert";
import path from "node:path";
import os from "node:os";
import fs from "node:fs/promises";
import {
  all,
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
import HttpClient from "@grucloud/core/HttpClient.js";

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
        `GoogleProvider has GOOGLE_CREDENTIALS ${!!process.env
          .GOOGLE_CREDENTIALS}`
      );
    }),
    all({
      gcloudConfig: () => getConfig(),
      // Set by start and read later: assign copies its input, so what changes is kept in one shared object.
      session: () => ({
        serviceAccountAccessToken: undefined,
        projectNumber: undefined,
      }),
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
            accessToken: () => state.session.serviceAccountAccessToken,
            projectNumber: () => state.session.projectNumber,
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
          pipe(
            all({
              configDir: () =>
                state.gcloudConfig?.config?.paths.global_config_dir,
              projectId: () => state.projectId(),
            }),
            ApplicationCredentialsFile
          )
        ),
    }),
    assign({
      readCredentialsJson: (state) =>
        pipe(
          () => process.env.GOOGLE_CREDENTIALS,
          when(
            isEmpty,
            pipe(() =>
              fs.readFile(state.resolveApplicationCredentialsFile(), "utf-8")
            )
          ),
          JSON.parse
        ),
    }),
    assign({
      // Authorizes once: later starts reuse the token.
      authorizeOnce: (state) =>
        unless(
          () => state.session.serviceAccountAccessToken,
          pipe(
            () => state.readCredentialsJson(),
            (credentials) => ({
              gcloudConfig: state.gcloudConfig,
              projectId: state.projectId(),
              projectName: state.projectName(),
              credentials,
            }),
            authorize,
            tap((accessToken) => {
              state.session.serviceAccountAccessToken = accessToken;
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
              Authorization: `Bearer ${state.session.serviceAccountAccessToken}`,
            }),
          }),
          HttpClient,
          callProp("get", "/"),
          get("data"),
          tap(({ projectNumber }) => {
            logger.debug(`started`);
            state.session.projectNumber = projectNumber;
          })
        )(),
    }),
    (state) => ({
      ...other,
      type: "google",
      name,
      makeConfig: () => state.mergedConfig,
      fnSpecs,
      start: state.start,
      info: pipe(
        ({ options } = {}) => ({
          options,
          config: state.mergedConfig,
          gcloudConfig: state.gcloudConfig,
          projectName: state.projectName(),
          projectId: state.projectId(),
          applicationCredentialsFile: state.resolveApplicationCredentialsFile(),
          serviceAccountName: ServiceAccountName,
        }),
        info
      ),
      init: pipe(
        ({ options, programOptions } = {}) => ({
          options,
          programOptions,
          gcloudConfig: state.gcloudConfig,
          region: state.region(),
          projectName: state.projectName(),
          projectId: state.projectId(),
          applicationCredentialsFile: state.resolveApplicationCredentialsFile(),
          serviceAccountName: ServiceAccountName,
        }),
        init
      ),
      unInit: pipe(
        ({ options } = {}) => ({
          options,
          gcloudConfig: state.gcloudConfig,
          projectName: state.projectName(),
          projectId: state.projectId(),
          applicationCredentialsFile: state.resolveApplicationCredentialsFile(),
          serviceAccountName: ServiceAccountName,
        }),
        unInit
      ),
      generateCode: pipe(
        ({ commandOptions, programOptions, providers }) => ({
          providers,
          providerName: name,
          providerConfig: state.mergedConfig,
          specs: fnSpecs(state.mergedConfig),
          commandOptions,
          programOptions,
        }),
        generateCode
      ),
    }),
    CoreProvider
  )();
