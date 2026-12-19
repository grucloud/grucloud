import assert from "node:assert";
import rubico from "rubico";
const {
  pipe,
  tap,
  get,
  pick,
  flatMap,
  map,
  not,
  filter,
  switchCase,
  tryCatch,
  fork,
  assign,
} = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, isEmpty } = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

const pickId = pipe([
  tap(({ resourceIdentifier }) => {
    assert(resourceIdentifier);
  }),
  pick(["resourceIdentifier"]),
]);

const decorate = ({ endpoint, config }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
    }),
    tap(({ policy }) => {
      assert(policy);
    }),
    assign({ policy: pipe([get("policy"), JSON.parse]) }),
  ]);

const filterPayload = pipe([
  tap(({ policy }) => {
    assert(policy);
  }),
  assign({
    policy: pipe([get("policy"), JSON.stringify]),
  }),
]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/VPCLattice.html
export const VpcLatticeAuthPolicy = () => ({
  type: "AuthPolicy",
  package: "vpc-lattice",
  client: "VPCLattice",
  propertiesDefault: {},
  omitProperties: ["resourceIdentifier", "createdAt", "lastUpdatedAt", "state"],
  inferName:
    ({ dependenciesSpec: { service, serviceNetwork } }) =>
    ({}) =>
      pipe([
        tap((params) => {
          assert(service || serviceNetwork);
        }),
        () => service || serviceNetwork,
      ])(),
  findName:
    ({ lives, config }) =>
    (live) =>
      pipe([
        () => live,
        get("resourceArn"),
        tap((resourceArn) => {
          assert(resourceArn);
        }),
        fork({
          service: pipe([
            lives.getById({
              type: "Service",
              group: "VpcLattice",
              providerName: config.providerName,
            }),
            get("name"),
          ]),
          serviceNetwork: pipe([
            lives.getById({
              type: "ServiceNetwork",
              group: "VpcLattice",
              providerName: config.providerName,
            }),
            get("name"),
          ]),
        }),
        tap(({ service, serviceNetwork }) => {
          assert(service || serviceNetwork);
        }),
        ({ service, serviceNetwork }) => service || serviceNetwork,
      ])(),
  findId: () =>
    pipe([
      get("resourceIdentifier"),
      tap((resourceIdentifier) => {
        assert(resourceIdentifier);
      }),
    ]),
  ignoreErrorCodes: ["ResourceNotFoundException"],
  dependencies: {
    service: {
      type: "Service",
      group: "VpcLattice",
      parent: true,
      dependencyId: ({ lives, config }) => pipe([get("resourceArn")]),
    },
    serviceNetwork: {
      type: "ServiceNetwork",
      group: "VpcLattice",
      parent: true,
      dependencyId: ({ lives, config }) => pipe([get("resourceArn")]),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/VPCLattice.html#getAuthPolicy-property
  getById: {
    method: "getAuthPolicy",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/VPCLattice.html#listAuthPolicys-property
  getList:
    ({ endpoint }) =>
    ({ lives, config }) =>
      pipe([
        tap((params) => {
          assert(config);
        }),
        () => ["Service", "ServiceNetwork"],
        flatMap(
          tryCatch(
            (type) =>
              pipe([
                lives.getByType({
                  type,
                  group: "VpcLattice",
                  providerName: config.providerName,
                }),
                map(
                  pipe([
                    tap((params) => {
                      assert(true);
                    }),
                    get("id"),
                    (resourceIdentifier) => ({ resourceIdentifier }),
                    endpoint().getAuthPolicy,
                    decorate({}),
                  ])
                ),
                tap((params) => {
                  assert(true);
                }),
              ])(),
            (error) =>
              pipe([
                tap((params) => {
                  assert(error);
                }),
                () => undefined,
              ])()
          )
        ),
        tap((params) => {
          assert(true);
        }),
        filter(not(isEmpty)),
      ])(),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/VPCLattice.html#putAuthPolicy-property
  create: {
    filterPayload,
    method: "putAuthPolicy",
    pickCreated: ({ payload }) => pipe([() => payload]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/VPCLattice.html#putAuthPolicy-property
  update: {
    method: "putAuthPolicy",
    filterParams: ({ payload, diff, live }) =>
      pipe([() => payload, filterPayload, defaultsDeep(pickId(live))])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/VPCLattice.html#deleteAuthPolicy-property
  destroy: {
    method: "deleteAuthPolicy",
    pickId,
  },
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: { service, serviceNetwork },
    config,
  }) =>
    pipe([
      tap((params) => {
        assert(service || serviceNetwork);
      }),
      () => otherProps,
      switchCase([
        () => service,
        defaultsDeep({
          resourceIdentifier: getField(service, "serviceIdentifier"),
        }),
        () => serviceNetwork,
        defaultsDeep({
          resourceIdentifier: getField(
            serviceNetwork,
            "serviceNetworkIdentifier"
          ),
        }),
        () => {
          assert(false, "missing service or serviceNetwork dependency");
        },
      ]),
    ])(),
});
