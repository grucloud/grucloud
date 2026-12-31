import assert from "node:assert";
import {
  all,
  append,
  assign,
  defaultsDeep,
  eq,
  filterOut,
  get,
  identity,
  isEmpty,
  map,
  not,
  pick,
  pipe,
  pluck,
  some,
  sortBy,
  startsWith,
  switchCase,
  tap,
  when,
} from "riocuru";

import { replaceWithName } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { getByNameCore } from "@grucloud/core/Common.js";
import { updateByOperations } from "../updateFields.js";

const pickId = pipe(
  pick(["EndpointGroupArn"]),
  tap(({ EndpointGroupArn }) => {
    assert(EndpointGroupArn);
  })
);

const decorate = () =>
  pipe(
    tap(({ EndpointDescriptions }) => {
      assert(EndpointDescriptions);
    }),
    ({ EndpointDescriptions, DestinationDescriptions, ...other }) => ({
      EndpointConfigurations: EndpointDescriptions,
      DestinationConfigurations: DestinationDescriptions,
      ...other,
    })
  );

const getEndpoints = get("EndpointConfigurations", []);

const omitEndpointsOf = (other) =>
  filterOut(({ EndpointId }) =>
    pipe(other, getEndpoints, some(eq(get("EndpointId"), EndpointId)))
  );

const getAddedEndpoints = ({ payload, live }) =>
  pipe(payload, getEndpoints, omitEndpointsOf(live));

const getRemovedEndpoints = ({ payload, live }) =>
  pipe(live, getEndpoints, omitEndpointsOf(payload));

// AWS does not keep the order of the endpoints
const sortEndpoints = when(
  get("EndpointConfigurations"),
  assign({
    EndpointConfigurations: pipe(getEndpoints, sortBy(get("EndpointId"))),
  })
);

export const GlobalAcceleratorCustomRoutingEndpointGroup = ({ compare }) => ({
  type: "CustomRoutingEndpointGroup",
  package: "global-accelerator",
  client: "GlobalAccelerator",
  region: "us-west-2",
  ignoreErrorCodes: ["EndpointGroupNotFoundException"],
  inferName:
    ({ dependenciesSpec: { listener } }) =>
    ({ EndpointGroupRegion }) =>
      pipe(
        tap(() => {
          assert(listener);
          assert(EndpointGroupRegion);
        }),
        () => `${listener}::${EndpointGroupRegion}`
      )(),
  findName:
    ({ lives, config }) =>
    (live) =>
      pipe(
        tap(() => {
          assert(live.EndpointGroupRegion);
        }),
        () => live,
        get("ListenerArn"),
        lives.getById({
          type: "Listener",
          group: "GlobalAccelerator",
          providerName: config.providerName,
        }),
        get("name"),
        tap((name) => {
          assert(name);
        }),
        append(`::${live.EndpointGroupRegion}`)
      )(),
  findId: () => pipe(get("EndpointGroupArn")),
  propertiesDefault: {
    HealthCheckIntervalSeconds: 30,
    ThresholdCount: 3,
    TrafficDialPercentage: 100,
  },
  omitProperties: [
    "ListenerArn",
    "HealthState",
    "EndpointGroupArn",
    "EndpointConfigurations[].HealthState",
    "EndpointConfigurations[].HealthReason",
  ],
  compare: compare({ filterAll: () => sortEndpoints }),
  dependencies: {
    listener: {
      type: "CustomRoutingListener",
      group: "GlobalAccelerator",
      parent: true,
      dependencyId: ({ lives, config }) =>
        pipe(
          get("ListenerArn"),
          tap((ListenerArn) => {
            assert(ListenerArn);
          })
        ),
    },
    ec2Instances: {
      type: "Instance",
      group: "EC2",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe(get("EndpointConfigurations"), pluck("EndpointId")),
    },
    eips: {
      type: "ElasticIpAddress",
      group: "EC2",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe(get("EndpointConfigurations"), pluck("EndpointId")),
    },
    loadBalancers: {
      type: "LoadBalancer",
      group: "ElasticLoadBalancingV2",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe(get("EndpointConfigurations"), pluck("EndpointId")),
    },
  },
  filterLive: ({ lives, providerConfig }) =>
    pipe(
      assign({
        EndpointConfigurations: pipe(
          get("EndpointConfigurations"),
          map(
            assign({
              EndpointId: pipe(
                get("EndpointId"),
                switchCase(
                  startsWith("arn:aws:elasticloadbalancing"),
                  replaceWithName({
                    groupType: "ElasticLoadBalancingV2::LoadBalancer",
                    path: "id",
                    providerConfig,
                    lives,
                  }),
                  startsWith("eipalloc-"),
                  replaceWithName({
                    groupType: "EC2::ElasticIpAddress",
                    path: "id",
                    providerConfig,
                    lives,
                  }),
                  startsWith("i-"),
                  replaceWithName({
                    groupType: "EC2::Instance",
                    path: "id",
                    providerConfig,
                    lives,
                  }),
                  identity
                )
              ),
            })
          )
        ),
      })
    ),
  getByName: getByNameCore,
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/GlobalAccelerator.html#describeCustomRoutingEndpointGroup-property
  getById: {
    method: "describeCustomRoutingEndpointGroup",
    getField: "EndpointGroup",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/GlobalAccelerator.html#createCustomRoutingEndpointGroup-property
  create: {
    method: "createCustomRoutingEndpointGroup",
    pickCreated: ({ payload }) => pipe(get("EndpointGroup")),
  },
  update: updateByOperations({
    name: "custom routing endpoint group",
    operations: [
      {
        fields: ["EndpointConfigurations"],
        isUsed: pipe(getAddedEndpoints, not(isEmpty)),
        method: "addCustomRoutingEndpoints",
        toParams: all({
          EndpointGroupArn: get("live.EndpointGroupArn"),
          EndpointConfigurations: getAddedEndpoints,
        }),
      },
      {
        fields: ["EndpointConfigurations"],
        isUsed: pipe(getRemovedEndpoints, not(isEmpty)),
        method: "removeCustomRoutingEndpoints",
        toParams: all({
          EndpointGroupArn: get("live.EndpointGroupArn"),
          EndpointIds: pipe(getRemovedEndpoints, pluck("EndpointId")),
        }),
      },
    ],
  }),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/GlobalAccelerator.html#deleteCustomRoutingEndpointGroup-property
  destroy: {
    method: "deleteCustomRoutingEndpointGroup",
    pickId,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/GlobalAccelerator.html#listEndpointGroups-property
  getList: ({ client, endpoint, getById, config }) =>
    pipe(
      {
        parent: { type: "CustomRoutingListener", group: "GlobalAccelerator" },
        pickKey: pipe(pick(["ListenerArn"])),
        method: "listCustomRoutingEndpointGroups",
        getParam: "EndpointGroups",
        config,
        decorate: ({ parent }) =>
          pipe(
            tap((params) => {
              assert(parent);
            }),
            defaultsDeep({
              ListenerArn: parent.ListenerArn,
              AcceleratorName: parent.AcceleratorName,
            }),
            decorate()
          ),
      },
      client.getListWithParent
    ),
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: { listener },
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        ListenerArn: getField(listener, "ListenerArn"),
      })
    )(),
});
