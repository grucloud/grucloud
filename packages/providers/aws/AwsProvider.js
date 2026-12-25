import assert from "node:assert";
import {
  all,
  assign,
  callProp,
  defaultsDeep,
  filterOut,
  get,
  identity,
  isEmpty,
  isFunction,
  map,
  not,
  omit,
  or,
  pipe,
  prepend,
  size,
  tap,
  tryCatch,
  when,
} from "riocuru";

import { loadConfig } from "@aws-sdk/node-config-provider";
import path from "node:path";

import { STS } from "@aws-sdk/client-sts";
import {
  AssumeRoleWithWebIdentityCommand,
  STSClient,
} from "@aws-sdk/client-sts";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "AwsProvider" });
import CoreProvider from "@grucloud/core/CoreProvider.js";
import {
  assignTagsSort,
  createEndpointOption,
  emulatorOptions,
} from "./AwsCommon.js";
import { mergeConfig } from "@grucloud/core/ProviderCommon.js";
import { getWebIdentityToken } from "@grucloud/core/getJwt.js";

import { createProjectAws } from "@grucloud/core/cli/providers/createProjectAws.js";

import { generateCode } from "./Aws2gc.js";
import { fnSpecs } from "./AwsProviderSpec.js";

const getRegionFromCredentialFiles = (config) =>
  pipe(
    tap((params) => {
      assert(config);
      //logger.debug(`getRegionFromCredentialFiles ${name}`);
    }),
    () => config,
    get("credentials.profile", "default"),
    (profile) =>
      pipe(
        () =>
          loadConfig(
            {
              configFileSelector: get("region"),
            },
            { profile }
          ),
        (awsConfig) => awsConfig({})
      )()
  )();

const getRegion = (config) =>
  pipe(
    tap((params) => {
      assert(config);
    }),
    () => config,
    getRegionFromCredentialFiles,
    (regionFromCredentialFiles) =>
      pipe(
        () => ({}),
        defaultsDeep({ region: config.region }),
        defaultsDeep({ region: regionFromCredentialFiles }),
        when(
          () => process.env.AWS_REGION,
          defaultsDeep({ region: process.env.AWS_REGION })
        ),
        defaultsDeep(config),
        get("region"),
        tap((region) => {
          //assert(region);
          logger.info(
            `using region '${region}', regionFromCredential: ${regionFromCredentialFiles}, AWS_REGION:${process.env.AWS_REGION}`
          );
        })
      )()
  )();

//TODO wrap for retry
const fetchAccountId =
  ({ name }) =>
  (config) =>
    tryCatch(
      pipe(
        tap(() => {
          assert(config);
          //logger.debug(`fetchAccountId ${name}`);
        }),
        createEndpointOption(config),
        (options) => new STS(options),
        callProp("getCallerIdentity", {}),
        get("Account"),
        tap((accountId) => {
          logger.debug(`fetchAccountId ${name}, accountId: ${accountId}`);
        })
      ),
      (error) => Promise.reject(error)
    )();

const assumeRoleWebIdentity = ({ RoleArn, RoleSessionName }) =>
  pipe(
    tap((WebIdentityToken) => {
      assert(WebIdentityToken);
      assert(RoleArn);
    }),
    (WebIdentityToken) => ({
      WebIdentityToken,
      RoleSessionName,
      RoleArn,
    }),
    (input) => new AssumeRoleWithWebIdentityCommand(input),
    (command) =>
      new STSClient({
        region: "us-east-1",
        ...emulatorOptions(),
      }).send(command),
    get("Credentials"),
    all({
      accessKeyId: get("AccessKeyId"),
      secretAccessKey: get("SecretAccessKey"),
      sessionToken: get("SessionToken"),
    })
  );

const createAwsProvider = ({
  region,
  name = "aws",
  stage = "dev",
  config,
  programOptions,
  configs = [],
  mapGloblalNameToResource,
  ...other
}) =>
  pipe(
    tap(() => {
      assert(
        or(
          not(() => config),
          () => isFunction(config)
        )(),
        "config must be a function"
      );
    }),
    () => ({ accountId: undefined, credentials: undefined }),
    (state) =>
      pipe(
        () => ({
          makeConfig: pipe(
            () => ({
              configDefault: {
                credentials: state.credentials,
                stage,
                accountId: () =>
                  state.accountId ??
                  process.env.AWS_ACCOUNT_ID ??
                  "000000000000",
                region,
                partition: "aws",
              },
              config,
              configs,
            }),
            mergeConfig
          ),
        }),
        assign({
          information:
            ({ makeConfig }) =>
            () => ({
              accountId: state.accountId,
              region,
              config: pipe(makeConfig, omit(["accountId"]))(),
            }),
          init:
            ({ makeConfig }) =>
            ({ options, programOptions }) =>
              pipe(
                tap(() => {
                  assert(programOptions.workingDirectory);
                }),
                all({
                  dirs: () => ({
                    destination: path.resolve(programOptions.workingDirectory),
                    providerDirectory: other.directory,
                  }),
                  config: makeConfig,
                }),
                assign({
                  profile: get("config.credentials.profile", "default"),
                }),
                createProjectAws({})
              )(),
          getListHof:
            () =>
            ({ getList, spec }) =>
              tryCatch(
                pipe(
                  tap(() => {
                    logger.debug(`getList ${spec.groupType}`);
                  }),
                  getList,
                  tap((items) => {
                    Array.isArray(items);
                  }),
                  map(assignTagsSort),
                  filterOut(isEmpty),
                  all({ items: identity, total: size }),
                  tap(({ total, items }) => {
                    logger.debug(`getList ${spec.groupType} total: ${total}`);
                  })
                ),
                (error) =>
                  pipe(
                    tap((params) => {
                      logger.error(`getList #${spec.groupType}, ${error}`);
                    }),
                    () => Promise.reject(error)
                  )()
              ),
        }),
        assign({
          start: ({ makeConfig, information }) =>
            pipe(
              () => process.env,
              tap.if(
                get("GRUCLOUD_ROLE_WEB_IDENTITY_ARN"),
                pipe(
                  () => ({
                    audience:
                      process.env.AWS_OAUTH_AUDIENCE ?? "aws.workload.identity",
                  }),
                  getWebIdentityToken,
                  assumeRoleWebIdentity({
                    RoleArn: process.env.GRUCLOUD_ROLE_WEB_IDENTITY_ARN,
                    RoleSessionName: "grucloud-session",
                  }),
                  tap((credentials) => {
                    state.credentials = credentials;
                  })
                )
              ),
              tap(() =>
                pipe(
                  { credentials: { clientConfig: { region: "us-east-1" } } },
                  defaultsDeep(makeConfig()),
                  fetchAccountId({ name }),
                  (id) => {
                    state.accountId = id;
                  }
                )
              ),
              information
            ),
        }),
        ({ makeConfig, information, start, init, getListHof }) => ({
          ...other,
          type: "aws",
          name,
          displayName: pipe(
            () => ({
              config,
              configs,
            }),
            mergeConfig,
            get("credentials.profile", ""),
            prepend(`${name} ${region} `)
          ),
          programOptions,
          makeConfig,
          fnSpecs,
          start,
          info: information,
          init,
          generateCode: pipe(
            ({ commandOptions, programOptions, providers }) => ({
              providerName: name,
              providers,
              providerConfig: makeConfig(),
              specs: fnSpecs(makeConfig()),
              commandOptions,
              programOptions,
            }),
            generateCode
          ),
          getListHof,
          mapGloblalNameToResource,
        }),
        CoreProvider
      )()
  )();

// Resolves the region first: from the config, the credential files or AWS_REGION.
export const AwsProvider = (options) =>
  pipe(
    tap(() => {
      assert(
        or(
          not(() => options.config),
          () => isFunction(options.config)
        )(),
        "config must be a function"
      );
    }),
    () => ({ config: options.config, configs: options.configs ?? [] }),
    mergeConfig,
    getRegion,
    (region) => ({ ...options, region }),
    createAwsProvider
  )();
