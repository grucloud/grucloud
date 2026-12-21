import assert from "node:assert";
import { defaultsDeep, get, pick, pipe, tap } from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTags } from "../AwsCommon.js";

import { Tagger, omitPropertiesMesh, assignTags } from "./AppMeshCommon.js";

const buildArn = () =>
  pipe(
    get("metadata.arn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ meshName, virtualGatewayName, gatewayRouteName }) => {
    assert(meshName);
    assert(virtualGatewayName);
    assert(gatewayRouteName);
  }),
  pick(["meshName", "virtualGatewayName", "gatewayRouteName"])
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    assignTags({ buildArn: buildArn(config), endpoint })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppMesh.html
export const AppMeshGatewayRoute = () => ({
  type: "GatewayRoute",
  package: "app-mesh",
  client: "AppMesh",
  propertiesDefault: {},
  omitProperties: [...omitPropertiesMesh],
  inferName:
    ({ dependenciesSpec: { mesh, virtualGateway } }) =>
    ({ gatewayRouteName }) =>
      pipe(
        tap((params) => {
          assert(mesh);
          assert(virtualGateway);
          assert(gatewayRouteName);
        }),
        () => `${mesh}::${virtualGateway}::${gatewayRouteName}`
      )(),
  findName:
    ({ lives, config }) =>
    ({ meshName, virtualGatewayName, gatewayRouteName }) =>
      pipe(
        tap((params) => {
          assert(meshName);
          assert(virtualGatewayName);
          assert(gatewayRouteName);
        }),
        () => `${meshName}::${virtualGatewayName}::${gatewayRouteName}`
      )(),
  findId: () =>
    pipe(
      get("metadata.arn"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes: ["NotFoundException"],
  dependencies: {
    mesh: {
      type: "Mesh",
      group: "AppMesh",
      parent: true,
      dependencyId: ({ lives, config }) => get("meshName"),
    },
    virtualGateway: {
      type: "VirtualGateway",
      group: "AppMesh",
      parent: true,
      // TODO also use meshName
      dependencyId: ({ lives, config }) => get("VirtualGatewayName"),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppMesh.html#describeGatewayRoute-property
  getById: {
    method: "describeGatewayRoute",
    getField: "gatewayRoute",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppMesh.html#listGatewayRoutes-property
  getList: ({ client, endpoint, getById, config }) =>
    pipe(
      {
        parent: { type: "VirtualGateway", group: "AppMesh" },
        pickKey: pipe(pick(["meshName", "virtualGatewayName"])),
        method: "listGatewayRoutes",
        getParam: "gatewayRoutes",
        config,
        decorate,
      },
      client.getListWithParent
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppMesh.html#createGatewayRoute-property
  create: {
    method: "createGatewayRoute",
    pickCreated: ({ payload }) => pipe(get("gatewayRoute")),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppMesh.html#updateGatewayRoute-property
  update: {
    method: "updateGatewayRoute",
    filterParams: ({ payload, diff, live }) => pipe(() => payload)(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppMesh.html#deleteGatewayRoute-property
  destroy: {
    method: "deleteGatewayRoute",
    pickId,
  },
  getByName: getByNameCore,
  tagger: pipe(({ config }) =>
    ({
      buildArn: buildArn({ config }),
    }), Tagger),
  configDefault: ({
    name,
    namespace,
    properties: { tags, ...otherProps },
    dependencies: {},
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        tags: buildTags({
          name,
          config,
          namespace,
          UserTags: tags,
          value: "value",
          key: "key",
        }),
      })
    )(),
});
