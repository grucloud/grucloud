import assert from "node:assert";
import { defaultsDeep, get, pick, pipe, tap } from "riocuru";

import { getField } from "@grucloud/core/ProviderCommon.js";
import { getByNameCore } from "@grucloud/core/Common.js";

const pickId = pipe(
  pick(["ListenerArn"]),
  tap(({ ListenerArn }) => {
    assert(ListenerArn);
  })
);

export const GlobalAcceleratorCustomRoutingListener = ({ cost }) => ({
  type: "CustomRoutingListener",
  cost: cost.free,
  package: "global-accelerator",
  client: "GlobalAccelerator",
  region: "us-west-2",
  ignoreErrorCodes: ["ListenerNotFoundException"],
  inferName:
    ({ dependenciesSpec: { accelerator } }) =>
    ({ Protocol, PortRanges }) =>
      pipe(
        tap(() => {
          assert(accelerator);
          assert(Protocol);
          assert(PortRanges);
        }),
        () =>
          `${accelerator}::${Protocol}::${PortRanges[0].FromPort}::${PortRanges[0].ToPort}`
      )(),
  findName: () =>
    pipe(
      tap(({ AcceleratorName, Protocol, PortRanges }) => {
        assert(AcceleratorName);
        assert(Protocol);
        assert(PortRanges);
      }),
      ({ AcceleratorName, Protocol, PortRanges }) =>
        `${AcceleratorName}::${Protocol}::${PortRanges[0].FromPort}::${PortRanges[0].ToPort}`
    ),
  findId: () =>
    pipe(
      get("ListenerArn"),
      tap((ListenerArn) => {
        assert(ListenerArn);
      })
    ),
  propertiesDefault: { ClientAffinity: "NONE" },
  omitProperties: ["AcceleratorArn"],
  dependencies: {
    accelerator: {
      type: "CustomRoutingAccelerator",
      group: "GlobalAccelerator",
      parent: true,
      dependencyId: ({ lives, config }) =>
        pipe(
          get("AcceleratorArn"),
          tap((AcceleratorArn) => {
            assert(AcceleratorArn);
          })
        ),
    },
  },
  getByName: getByNameCore,
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/GlobalAccelerator.html#listListeners-property
  getList: ({ client, endpoint, getById, config }) =>
    pipe(
      {
        parent: {
          type: "CustomRoutingAccelerator",
          group: "GlobalAccelerator",
        },
        pickKey: pipe(pick(["AcceleratorArn"])),
        method: "listCustomRoutingListeners",
        getParam: "Listeners",
        config,
        decorate: ({ parent }) =>
          pipe(
            tap((params) => {
              assert(parent.Name);
              assert(parent.AcceleratorArn);
            }),
            defaultsDeep({
              AcceleratorArn: parent.AcceleratorArn,
              AcceleratorName: parent.Name,
            })
          ),
      },
      client.getListWithParent
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/GlobalAccelerator.html#updateAccelerator-property
  //TODO
  update:
    ({ endpoint }) =>
    ({ pickId, payload, diff, live }) =>
      pipe(
        tap((params) => {
          assert(endpoint);
        }),
        () => diff
      )(),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/GlobalAccelerator.html#describeCustomRoutingListener-property
  getById: {
    method: "describeCustomRoutingListener",
    getField: "Listener",
    pickId,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/GlobalAccelerator.html#createCustomRoutingListener-property
  create: {
    method: "createCustomRoutingListener",
    pickCreated: ({ payload }) => pipe(get("Listener")),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/GlobalAccelerator.html#deleteCustomRoutingListener-property
  destroy: {
    method: "deleteCustomRoutingListener",
    pickId,
  },
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: { accelerator },
  }) =>
    pipe(
      tap((params) => {
        assert(accelerator);
      }),
      () => otherProps,
      defaultsDeep({
        AcceleratorArn: getField(accelerator, "AcceleratorArn"),
      })
    )(),
});
