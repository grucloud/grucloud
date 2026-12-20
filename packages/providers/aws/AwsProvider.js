import assert from "node:assert";
import {
  all,
  assign,
  defaultsDeep,
  filter,
  get,
  isEmpty,
  isFunction,
  map,
  not,
  omit,
  pipe,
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
import { assignTagsSort, createEndpointOption } from "./AwsCommon.js";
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
        (awsConfig) => awsConfig({}),
        tap((region) => {
          //assert(region);
        })
      )(),
    tap((region) => {
      //logger.debug(`getRegionFromCredentialFiles ${name} region: ${region}`);
    })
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
      )(),
    tap((params) => {
      assert(true);
    })
  )();

const createAwsProvider = ({
  region,
  name = "aws",
  stage = "dev",
  config,
  programOptions,
  configs = [],
  mapGloblalNameToResource,
  ...other
}) => {
  assert(config ? isFunction(config) : true, "config must be a function");

  let accountId;
  let _credentials;
  //TODO wrap for retry
  const fetchAccountId = (config) =>
    tryCatch(
      pipe(
        tap(() => {
          assert(config);
          //logger.debug(`fetchAccountId ${name}`);
        }),
        createEndpointOption(config),
        (options) => new STS(options),
        (sts) => sts.getCallerIdentity({}),
        get("Account"),
        tap((accountId) => {
          logger.debug(`fetchAccountId ${name}, accountId: ${accountId}`);
        })
      ),
      (error) => Promise.reject(error)
    )();

  const makeConfig = pipe(
    tap((params) => {
      assert(true);
    }),
    () =>
      mergeConfig({
        configDefault: {
          credentials: _credentials,
          stage,
          accountId: pipe(
            () => accountId,
            tap(() => {
              assert(accountId);
            })
          ),
          region,
          partition: "aws",
        },
        config,
        configs,
      })
  );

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
        }).send(command),
      get("Credentials"),
      ({ AccessKeyId, SecretAccessKey, SessionToken }) => ({
        accessKeyId: AccessKeyId,
        secretAccessKey: SecretAccessKey,
        sessionToken: SessionToken,
      })
    );

  const information = () => ({
    accountId,
    region,
    config: omit(["accountId"])(makeConfig()),
  });

  const start = pipe(
    () => process.env,
    tap.if(
      get("GRUCLOUD_ROLE_WEB_IDENTITY_ARN"),
      pipe(
        () => ({
          audience: process.env.AWS_OAUTH_AUDIENCE ?? "aws.workload.identity",
        }),
        getWebIdentityToken,
        assumeRoleWebIdentity({
          RoleArn: process.env.GRUCLOUD_ROLE_WEB_IDENTITY_ARN,
          RoleSessionName: "grucloud-session",
        }),
        tap((credentials) => {
          _credentials = credentials;
        })
      )
    ),
    tap(() =>
      pipe(
        { credentials: { clientConfig: { region: "us-east-1" } } },
        defaultsDeep(makeConfig()),
        fetchAccountId,
        (id) => {
          accountId = id;
        }
      )
    ),
    information
  );

  const init = ({ options, programOptions }) =>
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
      assign({ profile: get("config.credentials.profile", "default") }),
      createProjectAws({})
    )();

  const getListHof = ({ getList, spec }) =>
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
        filter(not(isEmpty)),
        (items) => ({ items, total: size(items) }),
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
    );

  return CoreProvider({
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
      (profile) => `${name} ${region} ${profile}`
    ),
    programOptions,
    makeConfig,
    fnSpecs,
    start,
    info: information,
    init,
    generateCode: ({ commandOptions, programOptions, providers }) =>
      generateCode({
        providerName: name,
        providers,
        providerConfig: makeConfig(),
        specs: fnSpecs(makeConfig()),
        commandOptions,
        programOptions,
      }),
    getListHof,
    mapGloblalNameToResource,
  });
};

// Resolves the region first: from the config, the credential files or AWS_REGION.
export const AwsProvider = (options) =>
  pipe(
    tap(() => {
      assert(
        options.config ? isFunction(options.config) : true,
        "config must be a function"
      );
    }),
    () =>
      getRegion(
        mergeConfig({ config: options.config, configs: options.configs ?? [] })
      ),
    (region) => createAwsProvider({ ...options, region })
  )();
