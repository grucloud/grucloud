import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, eq } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, when } = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

const managedByOther = () => pipe([eq(get("Type"), "NONE")]);

const pickId = pipe([
  tap((param) => {
    assert(true);
  }),
]);

const decorate = ({ endpoint, config }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
    }),
  ]);

const isInstanceUp = pipe([eq(get("Status"), "ACTIVE")]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/XRay.html
export const XRayEncryptionConfig = () => ({
  type: "EncryptionConfig",
  package: "xray",
  client: "XRay",
  omitProperties: ["KeyId", "Status"],
  inferName: () => pipe([() => "default"]),
  findName: () => pipe([() => "default"]),
  findId: () => pipe([() => "default"]),
  ignoreErrorCodes: ["ResourceNotFoundException"],
  managedByOther,
  cannotBeDeleted: managedByOther,
  dependencies: {
    kmsKey: {
      type: "Key",
      group: "KMS",
      dependencyId: ({ lives, config }) => pipe([get("KeyId")]),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/XRay.html#getGroup-property
  getById: {
    method: "getEncryptionConfig",
    getField: "EncryptionConfig",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/XRay.html#listGroups-property
  getList: {
    method: "getEncryptionConfig",
    getParam: "EncryptionConfig",
    decorate,
  },
  // No Create
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/XRay.html#putEncryptionConfig-property
  update: {
    method: "putEncryptionConfig",
    isInstanceUp,
    filterParams: ({ payload, diff, live }) =>
      pipe([
        () => payload,
        tap((params) => {
          assert(true);
        }),
      ])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/XRay.html#putEncryptionConfig-property
  destroy: {
    method: "putEncryptionConfig",
    pickId: pipe([() => ({ Type: "NONE" })]),
    isInstanceDown: isInstanceUp,
    shouldRetryOnExceptionMessages: [
      "A previous change is currently being applied",
    ],
  },
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: { kmsKey },
    config,
  }) =>
    pipe([
      () => otherProps,
      when(
        () => kmsKey,
        defaultsDeep({
          KeyId: getField(kmsKey, "Arn"),
        })
      ),
    ])(),
});
