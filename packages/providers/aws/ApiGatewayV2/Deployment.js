import assert from "node:assert";
import {
  all,
  defaultsDeep,
  eq,
  filter,
  filterOut,
  find,
  flatten,
  get,
  isEmpty,
  isIn,
  omit,
  pick,
  pipe,
  pluck,
  tap,
  when,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

import { dependencyIdApi, managedByOther } from "./ApiGatewayV2Common.js";

const pickId = pipe(
  tap(({ ApiId, DeploymentId }) => {
    assert(ApiId);
    assert(DeploymentId);
  }),
  pick(["ApiId", "DeploymentId"])
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    })
  );

const isUsedByStage = ({ lives, config }) =>
  pipe(
    get("DeploymentId"),
    isIn(
      pipe(
        lives.getByType({
          providerName: config.providerName,
          type: "Stage",
          group: "ApiGatewayV2",
        }),
        pluck("live.DeploymentId")
      )()
    )
  );

const sortUsedFirst = (isUsed) =>
  pipe(all([filter(isUsed), filterOut(isUsed)]), flatten);

// The deployments of an API have the same name: the one of the stage goes first
const getByName = ({ getList, findName }) =>
  getByNameCore({
    findName,
    getList: (params) =>
      pipe(params, getList, sortUsedFirst(isUsedByStage(params))),
  });

// An automatic deployment is made, and described, by API Gateway at each change of the API.
const omitAutomaticDescription = ({ liveIn }) =>
  when(() => liveIn?.AutoDeployed, omit(["Description"]));

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ApiGatewayV2.html
export const ApiGatewayV2Deployment = ({ compare }) => ({
  type: "Deployment",
  package: "apigatewayv2",
  client: "ApiGatewayV2",
  inferName: ({ dependenciesSpec: { api } }) =>
    pipe(
      tap((params) => {
        assert(api);
      }),
      () => `deployment::${api}`
    ),
  findName: () => pipe(({ ApiName }) => `deployment::${ApiName}`),
  findId: () =>
    pipe(
      get("DeploymentId"),
      tap((id) => {
        assert(id);
      })
    ),
  managedByOther,
  cannotBeDeleted: managedByOther,
  ignoreErrorCodes: ["NotFoundException", "BadRequestException"],
  ignoreResource: () =>
    pipe(
      get("dependencies"),
      find(eq(get("type"), "Stage")),
      get("ids"),
      isEmpty
    ),
  omitProperties: [
    "StageName",
    "CreatedDate",
    "DeploymentId",
    "DeploymentStatus",
    "DeploymentStatusMessage",
    "ApiName",
    "AutoDeployed",
  ],
  propertiesDefault: { Description: "" },
  filterLive: () => pick(["Description"]),
  compare: compare({ filterAll: omitAutomaticDescription }),
  dependencies: {
    api: {
      type: "Api",
      group: "ApiGatewayV2",
      parent: true,
      dependencyId: dependencyIdApi,
    },
    stage: {
      type: "Stage",
      group: "ApiGatewayV2",
      parent: true,
      dependencyId:
        ({ lives, config }) =>
        (live) =>
          pipe(
            lives.getByType({
              providerName: config.providerName,
              type: "Stage",
              group: "ApiGatewayV2",
            }),
            find(eq(get("live.DeploymentId"), live.DeploymentId)),
            get("id")
          )(),
    },
    route: {
      type: "Route",
      group: "ApiGatewayV2",
      dependsOnTypeOnly: true,
    },
    integration: {
      type: "Integration",
      group: "ApiGatewayV2",
      dependsOnTypeOnly: true,
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ApiGatewayV2.html#getDeployment-property
  getById: {
    method: "getDeployment",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ApiGatewayV2.html#listDeployments-property
  getList: ({ client, endpoint, getById, config }) =>
    pipe(
      {
        parent: { type: "Api", group: "ApiGatewayV2" },
        pickKey: pipe(pick(["ApiId"])),
        method: "getDeployments",
        getParam: "Items",
        config,
        decorate: ({ parent: { ApiId, Name: ApiName } }) =>
          pipe(defaultsDeep({ ApiId, ApiName })),
      },
      client.getListWithParent
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ApiGatewayV2.html#createDeployment-property
  create: {
    method: "createDeployment",
    shouldRetryOnExceptionMessages: [
      "Unable to deploy API because no routes exist in this API",
    ],
    pickCreated: ({ payload }) => pipe(defaultsDeep({ ApiId: payload.ApiId })),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ApiGatewayV2.html#updateDeployment-property
  update: {
    method: "updateDeployment",
    filterParams: ({ payload, diff, live }) =>
      pipe(() => payload, defaultsDeep(pickId(live)))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ApiGatewayV2.html#deleteDeployment-property
  destroy: {
    method: "deleteDeployment",
    pickId,
  },
  getByName,
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { api, stage },
  }) =>
    pipe(
      tap(() => {
        assert(api, "missing 'api' dependency");
      }),
      () => otherProps,
      defaultsDeep({
        ApiId: getField(api, "ApiId"),
        //TODO is StageName required ?
        StageName: getField(stage, "StageName"),
      })
    )(),
});
