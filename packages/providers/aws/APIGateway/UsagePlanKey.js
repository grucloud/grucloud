import assert from "node:assert";
import { defaultsDeep, get, map, pick, pipe, tap } from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { updateByOperations } from "../updateFields.js";

const findId = () => pipe(get("id"));

const pickId = pipe(
  tap(({ usagePlanId, keyId }) => {
    assert(usagePlanId);
    assert(keyId);
  }),
  pick(["usagePlanId", "keyId"])
);

const decorate = () =>
  pipe(({ value, ...other }) => ({ keyId: value, ...other }));

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/APIGateway.html
export const UsagePlanKey = ({ cost }) => ({
  type: "UsagePlanKey",
  cost: cost.free,
  package: "api-gateway",
  client: "APIGateway",
  // AWS accepts it in another operation, or under another name
  keepProperties: ["name"],
  findName: () => pipe(get("name")),
  findId,
  getByName: getByNameCore,
  omitProperties: ["keyId", "usagePlanId"],
  inferName: () => pipe(get("name")),
  propertiesDefault: { keyType: "API_KEY" },
  dependencies: {
    usagePlan: {
      type: "UsagePlan",
      group: "APIGateway",
      parent: true,
      dependencyId: ({ lives, config }) => get("usagePlanId"),
    },
    apiKey: {
      type: "ApiKey",
      group: "APIGateway",
      dependencyId: ({ lives, config }) => get("keyId"),
    },
  },
  ignoreErrorCodes: ["NotFoundException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/APIGateway.html#getUsagePlanKey-property
  getById: {
    method: "getUsagePlanKey",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/APIGateway.html#createUsagePlanKey-property
  create: {
    method: "createUsagePlanKey",
    pickCreated: ({ payload }) => pipe(() => payload),
  },
  update: updateByOperations({
    name: "API Gateway usage plan key",
    operations: [],
  }),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/APIGateway.html#deleteUsagePlanKey-property
  destroy: {
    method: "deleteUsagePlanKey",
    pickId,
  },
  getList: ({ client, config }) =>
    pipe(
      client.getListWithParent({
        parent: { type: "UsagePlan", group: "APIGateway" },
        config,
        pickKey: pipe(({ id }) => ({ usagePlanId: id })),
        method: "getUsagePlanKeys",
        getParam: "items",
        decorate:
          ({ lives, parent: { id } }) =>
          (live) =>
            pipe(
              () => live,
              defaultsDeep({
                usagePlanId: id,
              }),
              ({ id, type, value, ...other }) => ({
                keyId: id,
                keyType: type,
                id: value,
                ...other,
              })
            )(),
      })
    ),
  configDefault: ({
    properties,
    dependencies: { usagePlan, apiKey },
    config,
  }) =>
    pipe(
      tap((params) => {
        assert(usagePlan);
        assert(apiKey);
      }),
      () => properties,
      defaultsDeep({
        usagePlanId: getField(usagePlan, "id"),
        keyId: getField(apiKey, "id"),
      })
    )(),
});
