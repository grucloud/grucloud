import assert from "node:assert";
import {
  assign,
  callProp,
  defaultsDeep,
  eq,
  get,
  or,
  pick,
  pipe,
  tap,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { retryCall } from "@grucloud/core/Retry.js";

import { buildTags } from "../AwsCommon.js";

import { Tagger, assignTags } from "./GlobalAcceleratorCommon.js";

const pickId = pick(["AcceleratorArn"]);

const buildArn = () =>
  pipe(
    get("AcceleratorArn"),
    tap((AcceleratorArn) => {
      assert(AcceleratorArn);
    })
  );

const decorate =
  ({ endpoint, config }) =>
  (live) =>
    pipe(
      tap((params) => {
        assert(live.AcceleratorArn);
      }),
      () => live,
      pickId,
      endpoint().describeAcceleratorAttributes,
      pick(["AcceleratorAttributes"]),
      defaultsDeep(live),
      assignTags({ buildArn: buildArn({ config }), endpoint })
    )();

const updateAcceleratorAttributes = ({ endpoint, live }) =>
  pipe(
    tap((params) => {
      assert(live.AcceleratorArn);
    }),
    get("AcceleratorAttributes"),
    defaultsDeep({ AcceleratorArn: live.AcceleratorArn }),
    endpoint().updateAcceleratorAttributes
  );

export const GlobalAcceleratorAccelerator = () => ({
  type: "Accelerator",
  package: "global-accelerator",
  client: "GlobalAccelerator",
  region: "us-west-2",
  ignoreErrorCodes: ["AcceleratorNotFoundException"],
  inferName: () =>
    pipe(
      get("Name"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("Name"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findId: () =>
    pipe(
      get("AcceleratorArn"),
      tap((AcceleratorArn) => {
        assert(AcceleratorArn);
      })
    ),
  propertiesDefault: { Enabled: true, IpAddressType: "IPV4" },
  omitProperties: [
    "AcceleratorArn",
    "DnsName",
    "Status",
    "CreatedTime",
    "LastModifiedTime",
    "DualStackDnsName",
    "Events",
    "IpSets",
  ],
  dependencies: {
    s3Bucket: {
      type: "Bucket",
      group: "S3",
      dependencyId: ({ lives, config }) =>
        get("AcceleratorAttributes.FlowLogsS3Bucket"),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/GlobalAccelerator.html#describeAccelerator-property
  getById: {
    method: "describeAccelerator",
    getField: "Accelerator",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/GlobalAccelerator.html#listAccelerators-property
  getList: {
    method: "listAccelerators",
    getParam: "Accelerators",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/GlobalAccelerator.html#createAccelerator-property
  create: {
    method: "createAccelerator",
    pickCreated: ({ payload }) => pipe(get("Accelerator")),
    isInstanceUp: pipe(eq(get("Status"), "DEPLOYED")),
    postCreate:
      ({ endpoint, payload, created }) =>
      (live) =>
        pipe(
          () => payload,
          tap.if(
            get("AcceleratorAttributes.FlowLogsS3Bucket"),
            pipe(updateAcceleratorAttributes({ endpoint, live }))
          )
        )(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/GlobalAccelerator.html#deleteAccelerator-property
  destroy: {
    method: "deleteAccelerator",
    pickId,
    preDestroy: ({ endpoint, getById }) =>
      tap((live) =>
        pipe(
          () => ({
            AcceleratorArn: live.AcceleratorArn,
            Enabled: false,
          }),
          endpoint().updateAccelerator,
          () =>
            ({
              name: `describeAccelerator`,
              fn: pipe(() => live, getById),
              isExpectedResult: eq(get("Status"), "DEPLOYED"),
            }), retryCall
        )()
      ),
  },
  getByName: getByNameCore,
  tagger: pipe(({ config }) =>
    ({
      buildArn: buildArn({ config }),
    }), Tagger),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/GlobalAccelerator.html#updateAccelerator-property
  // TODO
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/GlobalAccelerator.html#updateAcceleratorAttributes-property
  update:
    ({ endpoint }) =>
    ({ pickId, payload, diff, live }) =>
      pipe(
        () => diff,
        get("liveDiff.updated"),
        tap.if(
          or(callProp("hasOwnProperty", "Enabled"), get("IpAddressType")),
          pipe(
            () => payload,
            pick(["Enabled", "IpAddressType"]),
            defaultsDeep({ AcceleratorArn: live.AcceleratorArn }),
            endpoint().updateAccelerator
          )
        ),
        tap.if(
          get("AcceleratorAttributes"),
          pipe(() => payload, updateAcceleratorAttributes({ endpoint, live }))
        )
      )(),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: {},
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({
          name,
          config,
          namespace,
          UserTags: Tags,
        }),
      })
    )(),
});
