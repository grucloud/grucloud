import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, assign } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, identity } = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTags } from "../AwsCommon.js";

import { Tagger, assignTags } from "./CostExplorerCommon.js";

const buildArn = () =>
  pipe([
    get("MonitorArn"),
    tap((arn) => {
      assert(arn);
    }),
  ]);

const pickId = pipe([
  tap(({ MonitorArn }) => {
    assert(MonitorArn);
  }),
  pick(["MonitorArn"]),
]);

const decorate = ({ endpoint }) => pipe([assignTags({ buildArn, endpoint })]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CostExplorer.html
export const CostExplorerAnomalyMonitor = () => ({
  type: "AnomalyMonitor",
  package: "cost-explorer",
  client: "CostExplorer",
  propertiesDefault: {},
  omitProperties: [
    "MonitorArn",
    "LastEvaluatedDate",
    "LastUpdatedDate",
    "CreationDate",
    "DimensionalValueCount",
  ],
  inferName: () =>
    pipe([
      get("MonitorName"),
      tap((Name) => {
        assert(Name);
      }),
    ]),
  findName: () =>
    pipe([
      get("MonitorName"),
      tap((name) => {
        assert(name);
      }),
    ]),
  findId: () =>
    pipe([
      get("MonitorArn"),
      tap((id) => {
        assert(id);
      }),
    ]),
  ignoreErrorCodes: ["UnknownMonitorException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CostExplorer.html#getAnomalyMonitor-property
  getById: {
    method: "getAnomalyMonitors",
    getField: "AnomalyMonitors",
    pickId: pipe([({ MonitorArn }) => ({ MonitorArnList: [MonitorArn] })]),
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CostExplorer.html#listAnomalyMonitors-property
  getList: {
    method: "getAnomalyMonitors",
    getParam: "AnomalyMonitors",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CostExplorer.html#createAnomalyMonitor-property
  create: {
    filterPayload: pipe([
      ({ Tags, ...payload }) => ({
        AnomalyMonitor: payload,
        ResourceTags: Tags,
      }),
    ]),
    method: "createAnomalyMonitor",
    pickCreated: ({ payload }) => pipe([identity]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CostExplorer.html#updateAnomalyMonitor-property
  update: {
    method: "updateAnomalyMonitor",
    filterParams: ({ payload, diff, live }) =>
      pipe([() => payload, defaultsDeep(pickId(live))])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CostExplorer.html#deleteAnomalyMonitor-property
  destroy: {
    method: "deleteAnomalyMonitor",
    pickId,
  },
  getByName: getByNameCore,
  tagger: ({ config }) =>
    Tagger({
      buildArn: buildArn({ config }),
    }),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: {},
    config,
  }) =>
    pipe([
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      }),
    ])(),
});
