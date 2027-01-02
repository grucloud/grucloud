import assert from "node:assert";
import {
  assign,
  defaultsDeep,
  eq,
  get,
  not,
  omit,
  pick,
  pipe,
  tap,
  tryCatch,
  when,
  startsWith,
} from "riocuru";
import { getField } from "@grucloud/core/ProviderCommon.js";

import { buildTags } from "../AwsCommon.js";
import { assignTags, Tagger } from "./SSMCommon.js";
import { parameterItems } from "./SSMCost.js";

const pickId = pipe(pick(["Name"]));

const buildArn = () => get("Name");

const decorate =
  ({ endpoint }) =>
  (live) =>
    pipe(
      () => live,
      pick(["Name"]),
      tryCatch(
        pipe(defaultsDeep({ WithDecryption: true }), endpoint().getParameter),
        // InvalidKeyId
        (error, input) =>
          pipe(
            () => input,
            defaultsDeep({ WithDecryption: false }),
            endpoint().getParameter
          )()
      ),
      get("Parameter"),
      defaultsDeep(live),
      assignTags({ endpoint, ResourceType: "Parameter" })
      // assign({
      //   Value: pipe([
      //     get("Value"),
      //     tryCatch(JSON.parse, (error, value) => value),
      //   ]),
      // }),
    )();

const isSecure = eq(get("Type"), "SecureString");

const ignoreErrorCodes = ["ParameterNotFound"];
// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SSM.html
export const SSMParameter = ({ cost }) => ({
  type: "Parameter",
  cost: cost.costOf(parameterItems),
  package: "ssm",
  client: "SSM",
  findName: () => get("Name"),
  findId: () =>
    pipe(
      get("ARN"),
      tap((ARN) => {
        assert(ARN);
      })
    ),
  inferName: () => get("Name"),
  ignoreResource: () => pipe(get("name"), startsWith("/cdk-bootstrap/")),
  dependencies: {
    kmsKey: {
      type: "Key",
      group: "KMS",
      dependencyId: ({ lives, config }) => get("KeyId"),
    },
  },
  omitProperties: ["Tier", "KeyId", "Policies"],
  // The value of a SecureString is decrypted by getParameter: never write it in resources.js
  environmentVariables: [
    {
      path: "Value",
      suffix: "VALUE",
      isSecret: isSecure,
      rejectEnvironmentVariable: () => not(isSecure),
      writeInEnvFile: () => isSecure,
    },
  ],
  filterLive: () =>
    pick(["Name", "Type", "Value", "Description", "Tier", "DataType"]),
  ignoreErrorCodes,
  getById: {
    method: "describeParameters",
    getField: "Parameters",
    pickId: pipe(({ Name }) => ({
      Filters: [{ Key: "Name", Values: [Name] }],
    })),
    decorate,
  },
  getList: {
    method: "describeParameters",
    getParam: "Parameters",
    decorate,
    ignoreErrorCodes: ["ParameterNotFound"],
  },
  create: {
    method: "putParameter",
    pickCreated:
      ({ payload }) =>
      () =>
        payload,
  },
  update: {
    method: "putParameter",
    extraParam: { Overwrite: true },
    filterParams: ({ payload, live }) => pipe(() => payload, omit(["Tags"]))(),
  },
  destroy: { method: "deleteParameter", pickId },
  getByName:
    ({ getById }) =>
    ({ name, lives, config }) =>
      pipe(() => ({ Name: name }), getById({ lives, config }))(),
  tagger: pipe(
    ({ config }) => ({
      buildArn: buildArn(config),
      additionalParams: pipe(() => ({ ResourceType: "Parameter" })),
    }),
    Tagger
  ),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { kmsKey },
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      }),
      when(() => kmsKey, defaultsDeep({ KeyId: getField(kmsKey, "Arn") }))
    )(),
  onDeployed: ({ resultCreate, lives, config }) =>
    pipe(
      tap(() => {
        assert(resultCreate);
        assert(lives);
        assert(config);
      })
    )(),
});
