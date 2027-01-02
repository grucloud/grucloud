import assert from "node:assert";
import { defaultsDeep, eq, first, get, pick, pipe, tap, unless } from "riocuru";
import { getByNameCore } from "@grucloud/core/Common.js";
import { retryCall } from "@grucloud/core/Retry.js";

import { findNameInTagsOrId, isAwsError } from "../AwsCommon.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { ipamPoolCidrItems } from "./EC2NetworkCost.js";

const pickId = pipe(pick(["IpamPoolId", "Cidr"]));

const findId = () =>
  pipe(
    get("Cidr"),
    tap((Cidr) => {
      assert(Cidr);
    })
  );

const isDeprovisioned = eq(get("State"), "deprovisioned");

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html
export const EC2IpamPoolCidr = ({ compare, cost }) => ({
  type: "IpamPoolCidr",
  cost: cost.costWith(ipamPoolCidrItems),
  package: "ec2",
  client: "EC2",
  //TODO what is cidr does not exist
  ignoreErrorCodes: ["InvalidIpamPoolId.NotFound"],
  omitProperties: ["IpamPoolId", "FailureReason", "NetmaskLength"],
  inferName: () => pipe(get("Cidr")),
  findName: findNameInTagsOrId({ findId }),
  findId,
  dependencies: {
    ipamPool: {
      type: "IpamPool",
      group: "EC2",
      parent: true,
      dependencyId: ({ lives, config }) => get("IpamPoolId"),
    },
  },
  cannotBeDeleted: () => isDeprovisioned,
  getById: {
    pickId,
    method: "getIpamPoolCidrs",
    getField: "IpamPoolCidrs",
  },
  create: {
    method: "provisionIpamPoolCidr",
    pickCreated: ({ payload }) => pipe(() => payload),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#getIpamPoolCidrs-property
  getList: ({ client, config }) =>
    pipe(
      client.getListWithParent({
        parent: { type: "IpamPool", group: "EC2" },
        pickKey: pipe(pick(["IpamPoolId"])),
        method: "getIpamPoolCidrs",
        getParam: "IpamPoolCidrs",
        config,
        decorate: ({ lives, parent: { IpamPoolId } }) =>
          pipe(defaultsDeep({ IpamPoolId })),
      })
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#deprovisionIpamPoolCidr-property
  destroy: ({ client, endpoint }) =>
    pipe(
      get("live"),
      (live) => ({
        name: "deprovisionIpamPoolCidr",
        // The weirdest API to delete a resource in my entire career.
        fn: pipe(
          () => live,
          pickId,
          endpoint().getIpamPoolCidrs,
          get("IpamPoolCidrs"),
          first,
          unless(
            isDeprovisioned,
            pipe(
              () => live,
              pickId,
              endpoint().deprovisionIpamPoolCidr,
              get("IpamPoolCidr")
            )
          )
        ),
        isExpectedException: isAwsError("InvalidIpamPoolId.NotFound"),
        shouldRetryOnException: pipe(eq(get("error.name"), "IncorrectState")),
        isExpectedResult: isDeprovisioned,
        config: { retryCount: 400, retryDelay: 5e3 },
      }),
      retryCall
    ),
  getByName: getByNameCore,
  configDefault: ({
    properties: { Tags, ...otherProps },
    dependencies: { ipamPool },
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        IpamPoolId: getField(ipamPool, "IpamPoolId"),
      })
    )(),
});
