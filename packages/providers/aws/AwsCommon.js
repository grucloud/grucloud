import assert from "node:assert";
import { createRequire } from "node:module";
import {
  all,
  and,
  assign,
  callProp,
  defaultsDeep,
  differenceWith,
  eq,
  filterOut,
  find,
  first,
  forEach,
  get,
  identity,
  includes,
  isDeepEqual,
  isEmpty,
  isFunction,
  isIn,
  isObject,
  keys,
  last,
  map,
  not,
  objOf,
  omit,
  or,
  pick,
  pipe,
  pluck,
  prepend,
  reduce,
  some,
  switchCase,
  tap,
  tryCatch,
  unless,
  values,
  when,
  reject,
} from "riocuru";
import { randomUUID } from "node:crypto";
import { diffJson } from "@grucloud/diff";
import { fromIni } from "@grucloud/credential-providers";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "AwsCommon" });
import { tos } from "@grucloud/core/tos.js";
import { retryCall } from "@grucloud/core/Retry.js";
import { OWN_CLIENTS } from "./ownClients.js";
import { createRequestHandler } from "./requestHandler.js";
import {
  configProviderDefault,
  compare,
  assignHasDiff,
  replaceWithName,
} from "@grucloud/core/Common.js";

const dependenciesFromEnv = {
  apiGatewayRestApis: {
    pathLive: "live.url",
    type: "RestApi",
    group: "APIGateway",
  },
  apiGatewayV2Apis: {
    pathLive: "live.Endpoint",
    type: "Api",
    group: "ApiGatewayV2",
  },
  appsyncGraphqlApis: {
    pathLive: "live.uris.GRAPHQL",
    type: "GraphqlApi",
    group: "AppSync",
  },
  cognitoUserPools: {
    pathLive: "id",
    type: "UserPool",
    group: "CognitoIdentityServiceProvider",
  },
  cognitoUserPoolClient: {
    pathLive: "id",
    type: "UserPoolClient",
    group: "CognitoIdentityServiceProvider",
  },
  rdsDbClusters: {
    pathLive: "live.DBClusterArn",
    type: "DBCluster",
    group: "RDS",
  },
  secretsManagerSecrets: {
    pathLive: "live.ARN",
    type: "Secret",
    group: "SecretsManager",
  },
  vpcLatticeService: {
    pathLive: "live.dnsEntry.domainName",
    type: "Service",
    group: "VpcLattice",
  },
};

const isPrefixOf = (str) => (prefix) => str.startsWith(prefix);

const replaceDependency =
  (dependencies) =>
  ({ lives, providerConfig, dependenciesOveride = {} }) =>
  (idToMatch) =>
    pipe(
      () => ({ ...dependencies, ...dependenciesOveride }),
      find(({ type, group, pathLive = "id" }) =>
        pipe(
          () => lives,
          tap((params) => {
            assert(type);
            assert(pathLive);
          }),
          some(
            and(
              eq(get("type"), type),
              eq(get("group"), group),
              pipe(get(pathLive), isPrefixOf(idToMatch))
            )
          )
        )()
      ),

      switchCase(
        isEmpty,
        pipe(() => idToMatch, replaceAccountAndRegion({ providerConfig })),
        ({ type, group, pathLive }) =>
          pipe(
            () => idToMatch,
            replaceWithName({
              groupType: `${group}::${type}`,
              path: pathLive,
              pathLive,
              providerConfig,
              lives,
              withSuffix: true,
            })
          )()
      )
    )();

export { replaceDependency };

export const replaceEnv = replaceDependency(dependenciesFromEnv);

const buildDependencyFromEnv =
  ({ pathEnvironment }) =>
  ({ pathLive, type, group }) => ({
    type,
    group,
    list: true,
    dependencyIds: ({ lives, config }) =>
      pipe(
        get(pathEnvironment),
        map((value) =>
          pipe(
            tap((params) => {
              assert(value);
              assert(pathLive);
            }),
            lives.getByType({
              providerName: config.providerName,
              type,
              group,
            }),
            find(pipe(get(pathLive), isPrefixOf(value))),
            get("id")
          )()
        ),
        values
      ),
  });

export const buildDependenciesFromEnv = ({ pathEnvironment }) =>
  pipe(
    () => dependenciesFromEnv,
    map(buildDependencyFromEnv({ pathEnvironment }))
  )();

const sortObject = pipe(
  Object.entries,
  callProp("sort", (a, b) => a[0].localeCompare(b[0])),
  Object.fromEntries
);

export { sortObject };

export const arnFromId = ({ config, service }) =>
  pipe(
    tap((id) => {
      assert(config.region);
      assert(config.accountId());
      assert(service);
      assert(id);
    }),
    // Gathered at each call: the account id is only known once the provider has started.
    all({
      partition: () => config.partition ?? "aws",
      region: () => config.region,
      accountId: () => config.accountId(),
      id: identity,
    }),
    ({ partition, region, accountId, id }) =>
      `arn:${partition}:${service}:${region}:${accountId}:${id}`
  );

const isAwsError = (code) =>
  pipe(
    tap((params) => {
      assert(code);
    }),
    eq(get("name"), code)
  );

export { isAwsError };

const throwIfNotAwsError = (code) =>
  switchCase(isAwsError(code), undefined, reject);

export { throwIfNotAwsError };

const replaceValueFromConfig =
  ({ providerConfig }) =>
  (value) =>
    pipe(
      tap((params) => {
        assert(providerConfig);
      }),
      () => providerConfig,
      Object.entries,
      find(eq(last, value)),
      first,
      switchCase(
        isEmpty,
        () => value,
        pipe(prepend("config."), (resource) => () => resource)
      )
    )();

export const assignValueFromConfig = ({ providerConfig, key }) =>
  assign({
    [key]: pipe(get(key), replaceValueFromConfig({ providerConfig })),
  });

export const replaceRegionAll =
  ({ providerConfig }) =>
  (region) =>
    pipe(
      tap((params) => {
        assert(providerConfig);
      }),
      () => providerConfig,
      Object.entries,
      find(eq(last, region)),
      first,
      switchCase(
        isEmpty,
        () => region,
        pipe(prepend("config."), (resource) => () => resource)
      )
    )();

export const replaceRegion = ({ providerConfig }) =>
  pipe(
    tap((params) => {
      assert(providerConfig);
      assert(providerConfig.region);
    }),
    when(
      includes(providerConfig.region),
      pipe(
        callProp("replaceAll", providerConfig.region, "${config.region}"),
        (resource) => () => "`" + resource + "`"
      )
    )
  );

// Replaces every occurrence of the account id, read at each call, with its config expression.
const replaceAccountId = ({ providerConfig }) =>
  pipe(
    all({ value: identity, accountId: () => providerConfig.accountId() }),
    ({ value, accountId }) =>
      value.replaceAll(accountId, "${config.accountId()}")
  );

export const replaceOwner = ({ providerConfig }) =>
  pipe(
    tap((params) => {
      assert(providerConfig.accountId());
    }),
    all({ resource: identity, accountId: () => providerConfig.accountId() }),
    ({ resource, accountId }) =>
      resource.replace(accountId, "${config.accountId()}"),
    (resource) => () => "`" + resource + "`"
  );

export const getNewCallerReference = () => `grucloud-${randomUUID()}`;

const extractKeys = ({ key }) =>
  switchCase(Array.isArray, pipe(pluck(key)), keys);

const filterTags = pipe(
  switchCase(
    Array.isArray,
    filterOut(
      pipe(
        switchCase(get("Key"), get("Key"), get("key"), get("key"), ""),
        callProp("startsWith", "aws")
      )
    ),
    isObject,
    pipe(
      Object.entries,
      filterOut(pipe(first, callProp("startsWith", "aws:"))),
      Object.fromEntries
    ),
    () => {
      assert(false, "tags should be an array or object");
    }
  )
);

const compareAwsTags = ({ getTargetTags, getLiveTags, tagsKey, key }) =>
  pipe(
    tap((params) => {
      assert(tagsKey);
    }),
    all({
      targetTags: pipe(
        get("target"),
        switchCase(
          () => getTargetTags,
          getTargetTags,
          pipe(get(tagsKey), (value) => value ?? [])
        )
      ),
      liveTags: pipe(
        get("live"),
        switchCase(
          () => getLiveTags,
          getLiveTags,
          pipe(get(tagsKey), (value) => value ?? [])
        ),
        filterTags
      ),
    }),

    assign({
      diffTags: diffJson({
        from: get("liveTags", []),
        to: get("targetTags", []),
      }),
      targetKeys: pipe(get("targetTags"), extractKeys({ key })),
      liveKeys: pipe(get("liveTags"), extractKeys({ key })),
    }),

    assign({
      removedKeys: ({ targetKeys, liveKeys }) =>
        pipe(
          () => targetKeys,
          differenceWith((left, right) => isDeepEqual(left)(right), liveKeys)
        )(),
    })
  );

// Written by the user, AWS does not add anything to them
const userKeys = [
  "Content",
  "DashboardBody",
  "EventPattern",
  "FilterPolicy",
  "Manifest",
  "Pattern",
  "SchemaDefinition",
  "SecretString",
  "StageVariables",
  "TableMappings",
  "Variables",
  "approvalRuleTemplateContent",
  "definition",
  "schema",
  "variables",
];

export const compareAws =
  ({
    getTargetTags,
    getLiveTags,
    omitTargetKey,
    tagsKey = "Tags",
    key = "Key",
  }) =>
  ({ filterAll, filterTarget, filterLive } = {}) =>
    pipe(
      all({
        tags: compareAwsTags({ getTargetTags, getLiveTags, tagsKey, key }),
        payloadDiff: compare({
          userKeys,
          filterAll,
          filterTarget,
          filterTargetDefault: omit([omitTargetKey, tagsKey]),
          filterLive,
          filterLiveDefault: omit([tagsKey, "$metadata"]),
        }),
      }),

      ({ payloadDiff, tags }) => ({ ...payloadDiff, tags }),

      assignHasDiff
    );

const proxyHandler = ({ endpointName, endpoint }) => ({
  get: (target, name, receiver) =>
    switchCase(eq(name, "then"), undefined, () =>
      pipe(
        tap(() => {
          //assert(endpointName);
          assert(endpoint);
          assert(isFunction(endpoint[name]), `${name} is not a function`);
        }),
        () =>
          (...args) =>
            retryCall({
              name: `${endpointName}.${name}`,
              //name: `${endpointName}.${name} ${JSON.stringify(args)}`,
              fn: pipe(
                () => endpoint[name](...args),

                omit(["$metadata"])
              ),
              isExpectedResult: () => true,
              config: { retryDelay: 30e3 },
              shouldRetryOnException: ({ error, name }) =>
                pipe(
                  or(
                    pipe(
                      () => error.code,
                      isIn([
                        "ECONNRESET",
                        "ERR_HTTP2_STREAM_CANCEL",
                        "ENETDOWN",
                        "EPROTO",
                        "ENOTFOUND",
                        "EHOSTUNREACH",
                        "ERR_SOCKET_CONNECTION_TIMEOUT",
                      ])
                    ),
                    pipe(
                      () => error.name,
                      isIn([
                        "Throttling",
                        "ThrottlingException",
                        "UnknownEndpoint",
                        "TooManyRequestsException",
                        "OperationAborted",
                        "TimeoutError",
                        "ServiceUnavailable",
                        "RequestLimitExceeded",
                        "SyntaxError", // SDK v3 JSON.parse exception
                        "InvalidSignatureException",
                      ])
                    )
                  ),
                  tap.if(identity, () => {
                    logger.info(
                      `shouldRetryOnException: ${name}: retrying, name: ${error.name}`
                    );
                  })
                )(),
            })
      )()
    )(),
});

// The options to call an emulator of AWS instead of AWS, if any.
// AWS_ENDPOINT_URL is the variable of the AWS CLI and SDKs, this version of the SDK ignores it.
// A bucket or a prefix in the host, "sync-127.0.0.1" for instance, would not resolve.
const emulatorOptions = () =>
  switchCase(
    () => process.env.AWS_ENDPOINT_URL,
    () => ({
      endpoint: process.env.AWS_ENDPOINT_URL,
      forcePathStyle: true,
      disableHostPrefix: true,
    }),
    () => process.env.LOCALSTACK,
    () => ({ endpoint: "http://localhost:4566", forcePathStyle: true }),
    () => ({})
  )();

export { emulatorOptions };

const createEndpointOption = (config) =>
  pipe(
    tap((params) => {
      assert(config);
    }),
    objOf("region"),
    when(
      () => config.region,
      defaultsDeep({
        region: config.region,
      })
    ),
    when(
      () => process.env.AWS_REGION,
      defaultsDeep({
        region: process.env.AWS_REGION,
      })
    ),
    switchCase(
      // from env var
      () => process.env.AWSAccessKeyId,
      defaultsDeep({
        credentials: {
          accessKeyId: process.env.AWSAccessKeyId,
          secretAccessKey: process.env.AWSSecretKey,
        },
      }),
      // from oauth2 with assumeRoleWebIdentity
      pipe(() => config, get("credentials.accessKeyId")),
      defaultsDeep({ credentials: config.credentials }),
      // from .aws/credentials
      () => config.credentials,
      defaultsDeep({ credentials: fromIni(config.credentials) }),
      identity
    ),
    defaultsDeep(emulatorOptions()),
    defaultsDeep(pipe(config, pick(["endpoint", "forcePathStyle"])))
  );

export { createEndpointOption };

// Kinesis uses HTTP/2, with its own handler. The AWS Emulator only supports HTTP/1.1.
const requestHandlerOptions = switchCase(
  and(
    eq(get("name"), "Kinesis"),
    not(() => process.env.AWS_ENDPOINT_URL)
  ),
  () => ({}),
  () => ({ requestHandler: createRequestHandler() })
);

// create: the options of a client => an object with a function for each operation
export const createClientProxy =
  ({ name, create, regionForce }) =>
  (config) =>
  (configOverride = {}) =>
    pipe(
      tap((params) => {
        assert(create);
        assert(config);
        assert(config.region);
        assert(configOverride);
      }),
      () => regionForce,
      createEndpointOption(config),
      tap(({ region }) => {
        assert(region);
      }),
      (options) => ({ ...options, ...configOverride }),
      create,
      (endpoint) =>
        new Proxy({}, proxyHandler({ endpointName: name, endpoint }))
    )();

// client: a class of the AWS SDK
export const createEndpointProxy = (regionForce) => (client) =>
  createClientProxy({
    name: client.name,
    regionForce,
    create: (options) =>
      new client({ ...requestHandlerOptions(client), ...options }),
  });

// The AWS SDK client of a group is loaded on demand.
const require = createRequire(import.meta.url);

const createSdkEndpoint = ({ packageName, entryPoint, regionForce }) =>
  pipe(
    tap((params) => {
      assert(packageName);
    }),
    () => `@aws-sdk/client-${packageName}`,
    require,

    get(entryPoint),
    tap((endpoint) => {
      assert(endpoint, `no endpoint ${packageName}:${entryPoint}`);
    }),
    createEndpointProxy(regionForce)
  )();

// { packageName: "ec2", entryPoint: "EC2" } => (config) => (options) => the client
export const createEndpoint = (options) =>
  pipe(
    OWN_CLIENTS,
    get(options.packageName),
    switchCase(
      Boolean,
      pipe(
        assign({ regionForce: () => options.regionForce }),
        createClientProxy
      ),
      () => createSdkEndpoint(options)
    )
  );

export const DecodeUserData = when(
  get("UserData"),
  assign({
    UserData: pipe(get("UserData"), (UserData) =>
      Buffer.from(UserData, "base64").toString()
    ),
  })
);

const hasKeyValueInTags =
  ({ key, value }) =>
  ({ live }) =>
    pipe(
      tap(() => {
        assert(key);
        assert(live);
      }),
      () => live,
      get("Tags"),
      some(and(eq(get("Key"), key), eq(get("Value"), value)))
    )();

export { hasKeyValueInTags };

const hasKeyInTags =
  ({ key }) =>
  (live) =>
    pipe(
      tap(() => {
        assert(key);
        assert(live);
      }),
      () => live,
      get("Tags", []),

      some(
        pipe(get("Key"), (tagKey) => new RegExp(`^${key}*`, "i").test(tagKey))
      )
    )();

export { hasKeyInTags };

const findValueInTags = ({ key }) =>
  pipe(
    tap((live) => {
      assert(key);
      assert(live);
    }),
    get("Tags"),
    find(eq(get("Key"), key)),
    get("Value")
  );

export { findValueInTags };

const findEksCluster =
  ({ lives, config, key = "aws:eks:cluster-name" }) =>
  (live) =>
    pipe(
      tap(() => {
        assert(lives, "lives");
      }),
      lives.getByType({
        type: "Cluster",
        group: "EKS",
        providerName: config.providerName,
      }),
      find(eq(get("name"), findValueInTags({ key })(live)))
    )();

export { findEksCluster };

const findNamespaceEksCluster =
  ({ config, key = "aws:eks:cluster-name" }) =>
  ({ live, lives }) =>
    pipe(
      tap(() => {
        assert(lives, "lives");
        assert(live, "live");
      }),
      () => live,
      findEksCluster({ config, lives, key }),

      unless(
        isEmpty,
        pipe(() => live, findNamespaceInTagsObject({ config }))
      )
    )();

export const findNamespaceInTagsOrEksCluster =
  ({ config, key }) =>
  ({ live, lives }) =>
    pipe(
      tap(() => {
        assert(lives, "lives");
        assert(live);
      }),
      () => ({ live }),
      findNamespaceInTags(config),
      when(
        isEmpty,
        pipe(
          () => ({
            live,
            lives,
          }),
          findNamespaceEksCluster({ config, key })
        )
      )
    )();

export const isOurMinionObject = ({
  tags,
  config: {
    stage,
    projectName,
    stageTagKey,
    projectNameKey,
    providerName,
    createdByProviderKey,
  },
}) =>
  //assert(tags);
  pipe(
    () => tags,
    tap(() => {
      assert(stage);
      assert(projectName);
      assert(providerName);
    }),
    and(
      eq(get(projectNameKey), projectName),
      eq(get(stageTagKey), stage),
      eq(get(createdByProviderKey), providerName)
    )
  )();

const localeCompare = ({ key, a, b }) => a[key].localeCompare(b[key]);

const sortTags = () =>
  callProp("sort", (a, b) =>
    pipe(
      switchCase(
        () => a.Key,
        pipe(() => ({ a, b, key: "Key" }), localeCompare),
        () => a.key,
        pipe(() => ({ a, b, key: "key" }), localeCompare),
        () => a.TagKey,
        pipe(() => ({ a, b, key: "TagKey" }), localeCompare),
        true
      )
    )()
  );

export { sortTags };

const assignTagsSort = pipe(
  switchCase(
    pipe(get("Tags"), Array.isArray),
    assign({ Tags: pipe(get("Tags"), sortTags()) }),
    pipe(get("TagsList"), Array.isArray),
    //CloudTrail
    assign({ TagsList: pipe(get("TagsList"), sortTags()) }),
    pipe(get("tags"), Array.isArray),
    assign({ tags: pipe(get("tags"), sortTags()) }),
    identity
  ),
  when(
    get("labels"),
    assign({
      labels: pipe(
        get("labels"),
        Object.entries,
        callProp("sort"),
        Object.fromEntries
      ),
    })
  )
);

export { assignTagsSort };

export const buildTags = ({
  name,
  config: {
    nameKey,
    managedByKey,
    managedByValue,
    stageTagKey,
    createdByProviderKey,
    projectNameKey,
    stage,
    providerName,
    projectName,
    namespaceKey,
  },
  namespace,
  UserTags = [],
  key = "Key",
  value = "Value",
}) =>
  pipe(
    tap(() => {
      // assert(name);
      assert(nameKey);
      assert(providerName);
      assert(stage);
      assert(projectName);
      assert(projectNameKey);
    }),
    () => [
      ...UserTags,
      {
        [key]: managedByKey,
        [value]: managedByValue,
      },
      {
        [key]: createdByProviderKey,
        [value]: providerName,
      },
      {
        [key]: stageTagKey,
        [value]: stage,
      },
      { [key]: projectNameKey, [value]: projectName },
    ],
    unless(
      () => isEmpty(name),
      (tags) => [
        ...tags,
        {
          [key]: nameKey,
          [value]: name,
        },
      ]
    ),
    unless(
      () => isEmpty(namespace),
      (tags) => [
        ...tags,
        {
          [key]: namespaceKey,
          [value]: namespace,
        },
      ]
    ),
    sortTags()
  )();

const isOurMinionFactory =
  ({ key = "Key", value = "Value", tags = "Tags" } = {}) =>
  ({
    live,
    config: {
      createdByProviderKey,
      providerName,
      projectNameKey,
      stageTagKey,
      stage,
      projectName,
    },
  }) =>
    pipe(
      tap(() => {
        assert(createdByProviderKey);
        assert(live);
        assert(stage);
      }),
      () => live,
      get(tags),
      and(
        find(and(eq(get(key), projectNameKey), eq(get(value), projectName))),
        find(and(eq(get(key), stageTagKey), eq(get(value), stage)))
      )
    )();

export { isOurMinionFactory };
export const isOurMinion = isOurMinionFactory({});

export const tagsExtractFromDescription = pipe(
  get("Description", ""),
  callProp("split", "tags:"),
  last,
  tryCatch(JSON.parse, () => ({}))
);

export const tagsRemoveFromDescription = pipe(
  get("Description", ""),
  callProp("split", "tags:"),
  first,
  callProp("trim")
);
//TODO
const findNamespaceInTags =
  ({ config }) =>
  (live) =>
    pipe(
      tap(() => {
        assert(live);
      }),
      () => live,
      get("Tags"),
      find(eq(get("Key"), config.namespaceKey)),
      get("Value", "")
    )();

export { findNamespaceInTags };

const findNamespaceInTagsObject =
  ({ config }) =>
  (live) =>
    pipe(
      tap(() => {
        assert(config.namespaceKey);
        assert(live);
      }),
      () => live,
      get("tags"),
      get(config.namespaceKey),
      (value) => value ?? ""
    )();

export { findNamespaceInTagsObject };

const findNameInKeyName = pipe(
  find(eq(get("Key"), configProviderDefault.nameKey)),
  get("Value")
);

const findNameInKeyCloudFormation = pipe(
  find(eq(get("Key"), "aws:cloudformation:logical-id")),
  get("Value")
);

//TODO params for key and value
// Calls the finders in order with the value: the first non-empty name wins, undefined when none.
export const findFirstName = (finders) => (value) =>
  pipe(
    finders,
    reduce(
      (name, finder) =>
        pipe(
          name,
          when(isEmpty, () => finder(value))
        ),
      null
    ),
    when(isEmpty, undefined)
  );

const findNameInTags =
  ({ tags = "Tags" } = {}) =>
  (live) =>
    pipe(
      tap(() => {
        assert(live);
      }),
      () => live,
      get(tags),
      (value) => value ?? [],

      switchCase(
        Array.isArray,
        findFirstName([findNameInKeyName, findNameInKeyCloudFormation]),
        pipe(get(configProviderDefault.nameKey))
      )
    )();

export { findNameInTags };

export const findNameInTagsOrId =
  ({ findId, tags }) =>
  ({ lives, config }) =>
  (live) =>
    pipe(
      tap(() => {
        //TODO move assert up
        assert(config);
        assert(live);
      }),
      () => live,
      findNameInTags({ tags }),
      when(
        isEmpty,
        pipe(() => live, findId({ lives, config }))
      ),
      tap((name) => {
        assert(name, `cannot find name or id for ${tos(live)}`);
      })
    )();

export const getByIdCore = ({ fieldIds, getList }) =>
  tryCatch(
    pipe(
      tap(({ id }) => {
        logger.debug(`getById ${fieldIds} ${id}`);
        assert(id);
      }),
      ({ id }) => ({ params: { [fieldIds]: [id] } }),
      getList,
      //get("items"),
      first
    ),
    (error) => {
      logger.debug(`getById  ${fieldIds} no result: ${error.message}`);
    }
  );

//move to EC2 Common
export const revokeSecurityGroupIngress =
  ({ endpoint }) =>
  (params) =>
    tryCatch(
      () => endpoint().revokeSecurityGroupIngress(params),
      tap.if(
        not(
          pipe(
            get("name"),
            isIn(["InvalidPermission.NotFound", "InvalidGroup.NotFound"])
          )
        ),
        (error) => Promise.reject(Error(error.message))
      )
    )();

export const removeRoleFromInstanceProfile = ({ endpoint }) =>
  tryCatch(
    pipe(
      tap(({ RoleName, InstanceProfileName }) => {
        assert(RoleName);
        assert(InstanceProfileName);
      }),
      endpoint().removeRoleFromInstanceProfile
    ),
    switchCase(
      //TODO use throwIfNotAwsError
      isAwsError("NoSuchEntity"),
      undefined,
      pipe(
        tap((error) => {
          logger.error(`iam role removeRoleFromInstanceProfile ${tos(error)}`);
        }),
        get("message"),
        Error,
        reject
      )
    )
  );

export const destroyNetworkInterfaces =
  ({ endpoint }) =>
  ({ Name, Values }) =>
    pipe(
      tap(() => {
        assert(endpoint);
        assert(Name);
        assert(Array.isArray(Values));
      }),
      () => ({
        Filters: [{ Name, Values }],
      }),
      endpoint().describeNetworkInterfaces,
      get("NetworkInterfaces", []),
      tap((NetworkInterfaces) => {
        logger.debug(
          `#NetworkInterfaces ${JSON.stringify(NetworkInterfaces, null, 4)}`
        );
      }),
      forEach(
        pipe(
          ({ NetworkInterfaceId, Attachment }) => ({
            name: `detachNetworkInterface NetworkInterfaceId ${NetworkInterfaceId}, AttachmentId: ${Attachment?.AttachmentId}`,
            fn: pipe(
              // detachNetworkInterface
              () => Attachment,
              get("AttachmentId"),
              unless(
                isEmpty,
                tryCatch(
                  pipe(
                    (AttachmentId) => ({
                      AttachmentId,
                      Force: true,
                    }),
                    endpoint().detachNetworkInterface
                  ),
                  // Ignore error
                  (error) => {
                    logger.info(
                      `detachNetworkInterface shouldRetryOnException: error: ${error.name}`
                    );
                  }
                )
              ),
              // deleteNetworkInterface
              () => ({ NetworkInterfaceId }),
              endpoint().deleteNetworkInterface
            ),
            isExpectedResult: () => true,
            config: { retryDelay: 10e3, retryCount: 45 * 6 },
            isExpectedException: pipe(
              or(isAwsError("InvalidNetworkInterfaceID.NotFound"))
            ),
            shouldRetryOnException: ({ error, name }) =>
              pipe(
                tap(() => {
                  logger.info(
                    `deleteNetworkInterface shouldRetryOnException: ${name} ${error}`
                  );
                }),
                () => error,
                // TODO isAwsErrors
                switchCase(
                  or(
                    isAwsError("InvalidParameterValue"),
                    isAwsError("OperationNotPermitted"),
                    isAwsError("InvalidNetworkInterface.InUse")
                  ),
                  true,
                  false
                )
              )(),
          }),
          retryCall
        )
      )
    )();

export const ignoreResourceCdk = () =>
  pipe(get("name"), callProp("startsWith", "cdk-"));

const replaceArnWithAccountAndRegion =
  ({ providerConfig, lives }) =>
  (Id) =>
    pipe(
      tap((params) => {
        assert(lives);
      }),
      () => lives,
      switchCase(
        // DynamoDB stream
        pipe(
          and(
            () => Id.startsWith("arn:aws:dynamodb"),
            () => Id.includes("/stream/")
          )
        ),
        pipe(
          () => Id,
          replaceWithName({
            groupType: "DynamoDB::Table",
            path: "live.LatestStreamArn",
            pathLive: "live.LatestStreamArn",
            providerConfig,
            lives,
          })
        ),
        //  replaceWithName
        or(
          () =>
            Id.startsWith(
              "arn:aws:iam::cloudfront:user/CloudFront Origin Access Identity"
            ),
          some(
            and(
              ({ id }) => Id.startsWith(id),
              //TODO
              //!Id.endsWith("amazonaws.com") &&
              and(
                () => Id != providerConfig.accountId(),
                not(
                  pipe(
                    () => [
                      "arn:aws:ecr",
                      "arn:aws:kinesis",
                      "budgets.amazonaws.com",
                      "arn:aws:lambda",
                      "arn:aws:dynamodb",
                      "arn:aws:es",
                      "arn:aws:firehose",
                      "arn:aws:events",
                      "arn:aws:rds",
                      "arn:aws:sqs",
                      "arn:aws:code",
                      "arn:aws:logs",
                      "arn:aws:glacier",
                      "arn:aws:states",
                      "arn:aws:ssm",
                      `arn:${
                        providerConfig.partition
                      }:iam::${providerConfig.accountId()}`,
                      "arn:aws:sns",
                      "arn:aws:s3",
                    ],
                    some((prefix) => Id.startsWith(prefix))
                  )
                )
              )
            )
          )
        ),
        pipe(
          () => Id,
          replaceWithName({
            path: "id",
            providerConfig,
            lives,
          })
        ),

        // Default - replace region and account
        pipe(
          () => Id,
          replaceAccountId({ providerConfig }),
          callProp("replaceAll", providerConfig.region, "${config.region}"),
          when(not(eq(Id)), (resource) => () => "`" + resource + "`")
        )
      )
    )();

export { replaceArnWithAccountAndRegion };

const replaceAccountAndRegion =
  ({ providerConfig }) =>
  (prop = "") =>
    pipe(
      () => prop,
      replaceAccountId({ providerConfig }),
      callProp("replaceAll", providerConfig.region, "${config.region}"),
      unless(eq(prop), (resource) => () => "`" + resource + "`")
    )();

export { replaceAccountAndRegion };
