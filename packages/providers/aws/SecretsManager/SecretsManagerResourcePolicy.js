import assert from "node:assert";
import {
  assign,
  defaultsDeep,
  eq,
  evolve,
  get,
  omit,
  pipe,
  switchCase,
  tap,
  tryCatch,
} from "riocuru";
import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { compareAws } from "../AwsCommon.js";
import { assignPolicyAccountAndRegion } from "../IAM/IAMCommon.js";

const compare = compareAws({});

const pickId = pipe(({ Name }) => ({ SecretId: Name }));

const managedByOther = ({ lives, config }) =>
  pipe(
    get("ARN"),
    lives.getById({
      type: "Secret",
      group: "SecretsManager",
      providerName: config.providerName,
    }),
    get("managedByOther")
  );

const stringifyResourcePolicy = evolve({
  ResourcePolicy: JSON.stringify,
});

const parseResourcePolicy = evolve({
  ResourcePolicy: tryCatch(JSON.parse, (error, payload) => payload),
});

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SecretsManager.html
export const SecretsManagerResourcePolicy = ({ cost }) => ({
  type: "ResourcePolicy",
  cost: cost.free,
  package: "secrets-manager",
  client: "SecretsManager",
  findName: () => pipe(get("Name")),
  findId: () => pipe(get("ARN")),
  ignoreErrorCodes: ["ResourceNotFoundException"],
  managedByOther,
  cannotBeDeleted: managedByOther,
  inferName: ({ dependenciesSpec: { secret } }) =>
    pipe(
      tap((params) => {
        assert(secret);
      }),
      () => secret
    ),
  dependencies: {
    secret: {
      type: "Secret",
      group: "SecretsManager",
      parent: true,
      dependencyId: ({ lives, config }) => get("ARN"),
    },
  },
  omitProperties: ["PolicyName"],
  compare: compare({
    filterAll: () => pipe(omit(["SecretId", "Name"])),
  }),
  filterLive: ({ lives, providerConfig }) =>
    pipe(
      evolve({
        ResourcePolicy: assignPolicyAccountAndRegion({ providerConfig, lives }),
      })
    ),
  getById: {
    method: "getResourcePolicy",
    pickId,
    decorate: () => pipe(parseResourcePolicy),
  },
  create: {
    method: "putResourcePolicy",
    filterPayload: pipe(stringifyResourcePolicy),
  },
  update: {
    method: "putResourcePolicy",
    filterParams: ({ payload, diff, live }) =>
      pipe(
        () => payload,
        stringifyResourcePolicy,
        assign({
          SecretId: () => live.ARN,
        })
      )(),
  },
  destroy: {
    method: "deleteResourcePolicy",
    pickId,
    isInstanceDown: pipe(eq(get("ResourcePolicy"), undefined)),
  },
  getByName: getByNameCore,
  configDefault: ({
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { secret },
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({ SecretId: getField(secret, "ARN") })
    )(),
  getList: ({ client, endpoint, getById, config }) =>
    pipe(
      {
        parent: { type: "Secret", group: "SecretsManager" },
        pickKey: pipe(({ Name }) => ({ SecretId: Name })),
        method: "getResourcePolicy",
        // A secret without a policy: AWS only returns its ARN and Name
        decorate: () =>
          switchCase(
            get("ResourcePolicy"),
            evolve({ ResourcePolicy: JSON.parse }),
            undefined
          ),
        config,
      },
      client.getListWithParent
    ),
});
