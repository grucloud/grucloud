import assert from "node:assert";
import { defaultsDeep, evolve, pipe, tap } from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";

const pickId = pipe(() => ({}));

const decorate = ({ endpoint, config }) =>
  pipe(
    tap(({ PolicyInJson }) => {
      assert(PolicyInJson);
      assert(config);
    }),
    evolve({ PolicyInJson: JSON.parse })
  );

const filterPayload = pipe(
  tap(({ PolicyInJson }) => {
    assert(PolicyInJson);
  }),
  evolve({ PolicyInJson: JSON.stringify })
);

const findName = () => pipe(() => "default");

const toPolicyHashCondition = pipe(
  tap(({ PolicyHash }) => {
    assert(PolicyHash);
  }),
  ({ PolicyHash }) => ({ PolicyHashCondition: PolicyHash })
);

const ignoreErrorCodes = ["EntityNotFoundException"];

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Glue.html
export const GlueResourcePolicy = ({ cost }) => ({
  type: "ResourcePolicy",
  cost: cost.free,
  package: "glue",
  client: "Glue",
  propertiesDefault: {},
  omitProperties: ["PolicyHash"],
  inferName: findName,
  findName,
  findId: findName,
  ignoreErrorCodes,
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Glue.html#getResourcePolicy-property
  getById: {
    method: "getResourcePolicy",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Glue.html#getResourcePolicy-property
  getList: {
    ignoreErrorCodes,
    method: "getResourcePolicy",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Glue.html#putResourcePolicy-property
  create: {
    filterPayload: pipe(
      filterPayload,
      defaultsDeep({
        PolicyExistsCondition: "NOT_EXIST",
      })
    ),
    method: "putResourcePolicy",
    pickCreated: ({ payload }) => pipe(() => payload),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Glue.html#putResourcePolicy-property
  update: {
    method: "putResourcePolicy",
    filterParams: ({ payload, diff, live }) =>
      pipe(
        () => payload,
        filterPayload,
        defaultsDeep({
          PolicyExistsCondition: "MUST_EXIST",
        })
      )(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Glue.html#deleteResourcePolicy-property
  destroy: {
    method: "deleteResourcePolicy",
    pickId: pipe(toPolicyHashCondition),
  },
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: {},
    config,
  }) => pipe(() => otherProps)(),
});
