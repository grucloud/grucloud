import assert from "node:assert";
import { defaultsDeep, eq, get, pick, pipe, tap } from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { buildTags } from "../AwsCommon.js";
import { findNameInTagsOrId } from "../AwsCommon.js";

import { tagResource, untagResource } from "./EC2Common.js";

const findId = () =>
  pipe(
    get("NetworkInsightsAnalysisId"),
    tap((id) => {
      assert(id);
    })
  );

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html
export const EC2NetworkInsightsAnalysis = () => ({
  type: "NetworkInsightsAnalysis",
  package: "ec2",
  client: "EC2",
  propertiesDefault: {},
  omitProperties: [
    "NetworkInsightsAnalysisArn",
    "NetworkInsightsAnalysisId",
    "NetworkInsightsPathId",
    "AdditionalAccounts",
    "FilterInArns",
    "StartDate",
    "Status",
    "StatusMessage",
    "WarningMessage",
    "NetworkPathFound",
    "CreatedDate",
    "UpdatedDate",
    "ForwardPathComponents",
    "ReturnPathComponents",
    "Explanations",
    "AlternatePathHints",
    "SuggestedAccounts",
  ],
  findName: findNameInTagsOrId({ findId }),
  findId,
  ignoreErrorCodes: ["ResourceNotFoundException", "InvalidParameterValue"],
  dependencies: {
    networkInsightsPath: {
      type: "NetworkInsightsPath",
      group: "EC2",
      required: true,
      dependencyId: () => get("NetworkInsightsPathId"),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#describeNetworkInsightsAnalyses-property
  getById: {
    method: "describeNetworkInsightsAnalyses",
    getField: "NetworkInsightsAnalyses",
    pickId: pipe(
      tap(({ NetworkInsightsAnalysisId }) => {
        assert(NetworkInsightsAnalysisId);
      }),
      ({ NetworkInsightsAnalysisId }) => ({
        NetworkInsightsAnalysisIds: [NetworkInsightsAnalysisId],
      })
    ),
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#describeNetworkInsightsAnalyses-property
  getList: {
    method: "describeNetworkInsightsAnalyses",
    getParam: "NetworkInsightsAnalyses",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#startNetworkInsightsAnalysis-property
  create: {
    method: "startNetworkInsightsAnalysis",
    pickCreated: () => get("NetworkInsightsAnalysis"),
    isInstanceUp: eq(get("Status"), "succeeded"),
    isInstanceError: eq(get("Status"), "failed"),
    getErrorMessage: get("StatusMessage", "failed"),
  },
  // TODO No update
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#deleteNetworkInsightsAnalysis-property
  destroy: {
    method: "deleteNetworkInsightsAnalysis",
    pickId: pipe(pick(["NetworkInsightsAnalysisId"])),
  },
  getByName: getByNameCore,
  tagger: () => ({ tagResource, untagResource }),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { networkInsightsPath },
    config,
  }) =>
    pipe(
      tap(() => {
        assert(networkInsightsPath);
      }),
      () => otherProps,
      defaultsDeep({
        NetworkInsightsPathId: getField(
          networkInsightsPath,
          "NetworkInsightsPathId"
        ),
        TagSpecifications: [
          {
            ResourceType: "network-insights-analysis",
            Tags: buildTags({ config, namespace, name, UserTags: Tags }),
          },
        ],
      })
    )(),
});
