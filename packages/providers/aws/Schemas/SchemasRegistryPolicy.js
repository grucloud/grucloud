import assert from "node:assert";
import {
  defaultsDeep,
  evolve,
  get,
  pick,
  pipe,
  switchCase,
  tap,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import {
  assignPolicyAccountAndRegion,
  sortStatements,
} from "../IAM/IAMCommon.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

import { ignoreErrorCodes } from "./SchemasCommon.js";

const pickId = pipe(
  tap(({ RegistryName }) => {
    assert(RegistryName);
  }),
  pick(["RegistryName"])
);

const decorate = ({ endpoint, live }) =>
  pipe(
    tap((params) => {
      assert(live.RegistryName);
    }),
    defaultsDeep({ RegistryName: live.RegistryName }),
    // No policy: there is nothing to list
    switchCase(
      get("Policy"),
      evolve({ Policy: pipe(JSON.parse, sortStatements) }),
      undefined
    )
  );

const filterPayload = pipe(evolve({ Policy: JSON.stringify }));

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Schemas.html
export const SchemasRegistryPolicy = () => ({
  type: "RegistryPolicy",
  package: "schemas",
  client: "Schemas",
  propertiesDefault: {},
  omitProperties: ["RegistryName", "RevisionId"],
  inferName:
    ({ dependenciesSpec: { registry } }) =>
    ({}) =>
      pipe(
        tap((name) => {
          assert(registry);
        }),
        () => `${registry}`
      )(),
  findName:
    () =>
    ({ RegistryName }) =>
      pipe(
        tap((name) => {
          assert(RegistryName);
        }),
        () => `${RegistryName}`
      )(),
  findId: () =>
    pipe(
      get("RegistryName"),
      tap((id) => {
        assert(id);
      })
    ),
  filterLive: ({ lives, providerConfig }) =>
    pipe(
      evolve({
        Policy: assignPolicyAccountAndRegion({ providerConfig, lives }),
      })
    ),
  ignoreErrorCodes,
  dependencies: {
    registry: {
      type: "Registry",
      group: "Schemas",
      parent: true,
      dependencyId: ({ lives, config }) =>
        pipe(
          get("RegistryName"),
          tap((RegistryName) => {
            assert(RegistryName);
          })
        ),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Schemas.html#getSchema-property
  getById: {
    method: "getResourcePolicy",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Schemas.html#listSchemas-property
  getList: ({ client, endpoint, getById, config }) =>
    pipe(
      {
        parent: { type: "Registry", group: "Schemas" },
        pickKey: pipe(
          pick(["RegistryName"]),
          tap(({ RegistryName }) => {
            assert(RegistryName);
          })
        ),
        method: "getResourcePolicy",
        config,
        decorate: ({ parent }) =>
          pipe(decorate({ endpoint, config, live: parent })),
      },
      client.getListWithParent
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Schemas.html#putResourcePolicy-property
  create: {
    filterPayload,
    method: "putResourcePolicy",
    pickCreated: ({ payload }) => pipe(() => payload),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Schemas.html#putResourcePolicy-property
  update: {
    method: "putResourcePolicy",
    filterParams: ({ payload, diff, live }) =>
      pipe(() => payload, filterPayload)(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Schemas.html#deleteResourcePolicy-property
  destroy: {
    method: "deleteResourcePolicy",
    pickId,
  },
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: { registry },
    config,
  }) =>
    pipe(
      tap((params) => {
        assert(registry);
      }),
      () => otherProps,
      defaultsDeep({
        RegistryName: getField(registry, "RegistryName"),
      })
    )(),
});
