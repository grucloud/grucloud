import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  callProp,
  eq,
  find,
  forEach,
  get,
  isNotEmpty,
  pipe,
  tap,
} from "riocuru";

// AWS only bills what they are used for: the requests, the traffic, the storage.
const FREE_SERVICES = [
  "Account",
  "Amplify",
  "ApiGatewayV2",
  "AppConfig",
  "AppIntegrations",
  "AppSync",
  "ApplicationAutoScaling",
  "ApplicationInsights",
  "Aps",
  "Athena",
  "AutoScalingPlans",
  "Budgets",
  "CloudWatchEvents",
  "CloudWatchLogs",
  "CodeArtifact",
  "CodeBuild",
  "CodeCatalyst",
  "CodeCommit",
  "CodeDeploy",
  "CodeStarConnections",
  "CodeStarNotifications",
  "Cognito",
  "CognitoIdentityServiceProvider",
  "ControlTower",
  "CostExplorer",
  "DeviceFarm",
  "ECR",
  "EMRContainers",
  "EMRServerless",
  "EventBridge",
  "Fis",
  "Glacier",
  "Grafana",
  "IVS",
  "IdentityStore",
  "IoT",
  "Ivschat",
  "KinesisAnalyticsV2",
  "KinesisVideo",
  "LakeFormation",
  "Lambda",
  "LexModelsV2",
  "LicenseManager",
  "Location",
  "MediaPackage",
  "MediaStore",
  "MediaTailor",
  "OAM",
  "Organisations",
  "Pipes",
  "RAM",
  "RUM",
  "Rbin",
  "Rekognition",
  "ResourceExplorer2",
  "ResourceGroups",
  "RolesAnywhere",
  "S3",
  "SNS",
  "SQS",
  "SSMContacts",
  "SSOAdmin",
  "Scheduler",
  "Schemas",
  "ServiceQuotas",
  "Shield",
  "Signer",
  "StepFunctions",
  "WorkSpacesWeb",
  "XRay",
];

const config = { region: "us-east-1" };

const CONTEXT = { config, dependencies: () => ({}) };

const assertFree = ({ group, type, cost }) =>
  assert.deepEqual(cost?.(CONTEXT)({}), [], `${group}::${type}`);

const readSpecs = pipe(
  (service) => import(`../${service}/index.js`),
  callProp("default", { config })
);

const assertFreeService = (service) =>
  pipe(
    service,
    readSpecs,
    tap((specs) => assert(isNotEmpty(specs), service)),
    forEach(assertFree)
  );

const assertUnknown = ({ service, type }) =>
  pipe(service, readSpecs, find(eq(get("type"), type)), (spec) =>
    assert.equal(spec.cost, undefined, type)
  );

describe("the free services", () => {
  it("have only free resources", () =>
    pipe(FREE_SERVICES, forEach(assertFreeService)));

  it("do not tell the price of what a template creates", () =>
    pipe(
      [
        { service: "CloudFormation", type: "Stack" },
        { service: "CloudFormation", type: "StackSet" },
        { service: "ServiceCatalog", type: "ProvisionedProduct" },
      ],
      forEach(assertUnknown)
    ));
});
