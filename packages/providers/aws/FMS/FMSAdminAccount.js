import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, identity } = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { ignoreErrorCodes } from "./FMSCommon.js";

const pickId = pipe([
  tap((params) => {
    assert(true);
  }),
]);

const decorate = ({ endpoint, config }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
    }),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/FMS.html
export const FMSAdminAccount = () => ({
  type: "AdminAccount",
  package: "fms",
  client: "FMS",
  propertiesDefault: {},
  omitProperties: [],
  findName: () => pipe([() => "default"]),
  findId: () => pipe([() => "default"]),
  inferName: () => () => "default",
  ignoreErrorCodes,
  dependencies: {
    account: {
      type: "Account",
      group: "Organisations",
      dependencyId: () =>
        pipe([
          get("AdminAccount"),
          tap((AdminAccount) => {
            assert(AdminAccount);
          }),
        ]),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/FMS.html#getAdminAccount-property
  getById: {
    method: "getAdminAccount",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/FMS.html#getAdminAccount-property
  getList: {
    method: "getAdminAccount",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/FMS.html#associateAdminAccount-property
  create: {
    method: "associateAdminAccount",
    pickCreated: ({ payload }) => pipe([identity]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/FMS.html#deleteAdminAccount-property
  destroy: {
    method: "disassociateAdminAccount",
    pickId,
  },
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: { account },
    config,
  }) =>
    pipe([
      tap((params) => {
        assert(account);
      }),
      () => otherProps,
      defaultsDeep({
        AdminAccount: getField(account, "Id"),
      }),
    ])(),
});
