import assert from "node:assert";
import { evolve, get, omit, pick, pipe, tap, defaultsDeep } from "riocuru";
import { buildTags } from "../AwsCommon.js";
import { Tagger, assignTags } from "./CloudWatchCommon.js";
import { dashboardItems } from "./CloudWatchCost.js";

const buildArn = () => get("DashboardArn");

const decorate = ({ endpoint }) =>
  pipe(
    tap(({ DashboardBody }) => {
      assert(DashboardBody);
    }),
    evolve({ DashboardBody: JSON.parse }),
    assignTags({ buildArn: buildArn(), endpoint })
  );

const stringifyDashboardBody = evolve({
  DashboardBody: JSON.stringify,
});

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudWatch.html
export const CloudWatchDashboard = ({ cost }) => ({
  type: "Dashboard",
  cost: cost.costOf(dashboardItems),
  package: "cloudwatch",
  client: "CloudWatch",
  inferName: () => get("DashboardName"),
  findName: () => pipe(get("DashboardName")),
  findId: () => pipe(get("DashboardArn")),
  ignoreErrorCodes: ["ResourceNotFound", "DashboardNotFoundError"],
  propertiesDefault: {},
  filterLive: ({ lives, providerConfig }) =>
    pipe(
      tap((params) => {
        assert(true);
      })
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudWatch.html#getDashboard-property
  getById: {
    method: "getDashboard",
    pickId: pipe(pick(["DashboardName"])),
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudWatch.html#listDashboards-property
  getList: {
    method: "listDashboards",
    getParam: "DashboardEntries",
    decorate: get("getById"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudWatch.html#putDashboard-property
  create: {
    method: "putDashboard",
    pickCreated: ({ payload }) => pipe(() => payload),
    filterPayload: pipe(stringifyDashboardBody),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudWatch.html#putDashboard-property
  update: {
    method: "putDashboard",
    filterParams: ({ payload, live }) =>
      pipe(() => payload, stringifyDashboardBody)(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudWatch.html#deleteDashboards-property
  destroy: {
    method: "deleteDashboards",
    pickId: pipe(({ DashboardName }) => ({ DashboardNames: [DashboardName] })),
  },
  getByName: ({ getList, endpoint, getById }) =>
    pipe(({ name }) => ({ DashboardName: name }), getById({})),
  tagger: pipe(
    ({ config }) => ({
      buildArn: buildArn({ config }),
    }),
    Tagger
  ),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      })
    )(),
});
