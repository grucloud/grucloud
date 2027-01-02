import assert from "node:assert";
import { defaultsDeep, get, identity, pipe, tap } from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { ignoreErrorCodes } from "./FMSCommon.js";

const pickId = pipe(
  tap((params) => {
    assert(true);
  })
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/FMS.html
export const FMSAdminAccount = ({ cost }) => ({
  type: "AdminAccount",
  cost: cost.free,
  package: "fms",
  client: "FMS",
  propertiesDefault: {},
  findName: () => pipe(() => "default"),
  findId: () => pipe(() => "default"),
  inferName: () => () => "default",
  ignoreErrorCodes,
  dependencies: {
    account: {
      type: "Account",
      group: "Organisations",
      dependencyId: () =>
        pipe(
          get("AdminAccount"),
          tap((AdminAccount) => {
            assert(AdminAccount);
          })
        ),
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
    pickCreated: ({ payload }) => pipe(identity),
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
    pipe(
      tap((params) => {
        assert(account);
      }),
      () => otherProps,
      defaultsDeep({
        AdminAccount: getField(account, "Id"),
      })
    )(),
});
