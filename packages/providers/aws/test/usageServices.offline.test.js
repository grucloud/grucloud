import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  applyTo,
  callProp,
  eq,
  filter,
  find,
  forEach,
  get,
  isNil,
  map,
  pipe,
  pluck,
  sort,
} from "riocuru";

// What AWS bills by itself, from the activity of the account or from what a template creates: no cost
const UNKNOWN = {
  AuditManager: ["Assessment"],
  Backup: ["BackupSelection", "Framework"],
  CloudFormation: ["Stack", "StackSet"],
  CloudFront: ["MonitoringSubscription"],
  CloudTrail: ["EventDataStore"],
  CloudWatch: ["MetricStream"],
  Config: [
    "ConfigRule",
    "ConfigurationRecorderStatus",
    "ConformancePack",
    "OrganizationConfigRule",
    "OrganizationConformancePack",
  ],
  Detective: ["Graph", "Member", "OrganizationConfiguration"],
  ElasticBeanstalk: ["Environment"],
  GuardDuty: ["Detector", "Member", "OrganizationConfiguration"],
  Imagebuilder: ["Image"],
  Inspector2: ["Enabler", "OrganizationConfiguration"],
  Macie2: ["Account", "ClassificationJob", "Member"],
  MediaLive: ["Channel", "Input", "Multiplex"],
  SecurityHub: [
    "Account",
    "Member",
    "OrganizationConfiguration",
    "StandardsSubscription",
  ],
  ServiceCatalog: ["ProvisionedProduct"],
};

// Free, except with these properties
const USAGES = [
  {
    service: "ACM",
    type: "Certificate",
    properties: { Options: { Export: "ENABLED" } },
  },
  {
    service: "AccessAnalyzer",
    type: "Analyzer",
    properties: { type: "ACCOUNT_UNUSED_ACCESS" },
  },
  {
    service: "AccessAnalyzer",
    type: "Analyzer",
    properties: { type: "ORGANIZATION_INTERNAL_ACCESS" },
  },
  {
    service: "Appflow",
    type: "Flow",
    properties: { triggerConfig: { triggerType: "Scheduled" } },
  },
  {
    service: "Batch",
    type: "ComputeEnvironment",
    properties: { computeResources: { minvCpus: 2 } },
  },
  {
    service: "CloudFront",
    type: "Distribution",
    properties: { ViewerCertificate: { SSLSupportMethod: "vip" } },
  },
  {
    service: "CloudTrail",
    type: "Trail",
    properties: {
      EventSelectors: [{ DataResources: [{ Type: "AWS::S3::Object" }] }],
    },
  },
  {
    service: "CloudTrail",
    type: "Trail",
    properties: { AdvancedEventSelectors: [{ Name: "data" }] },
  },
  {
    service: "Imagebuilder",
    type: "ImagePipeline",
    properties: { schedule: { scheduleExpression: "rate(1 day)" } },
  },
  {
    service: "S3Control",
    type: "StorageLensConfiguration",
    properties: {
      AccountLevel: { ActivityMetrics: { IsEnabled: true }, BucketLevel: {} },
    },
  },
  {
    service: "S3Control",
    type: "StorageLensConfiguration",
    properties: {
      AccountLevel: {
        BucketLevel: { PrefixLevel: { StorageMetrics: { IsEnabled: true } } },
      },
    },
  },
  {
    service: "S3Control",
    type: "StorageLensConfiguration",
    properties: {
      AccountLevel: { BucketLevel: {}, StorageLensGroupLevel: {} },
    },
  },
];

const FREE = [
  {
    service: "S3Control",
    type: "StorageLensConfiguration",
    properties: {
      AccountLevel: {
        ActivityMetrics: { IsEnabled: false },
        BucketLevel: {},
      },
    },
  },
  {
    service: "AccessAnalyzer",
    type: "Analyzer",
    properties: { type: "ACCOUNT" },
  },
  {
    service: "Appflow",
    type: "Flow",
    properties: { triggerConfig: { triggerType: "OnDemand" } },
  },
  {
    service: "Batch",
    type: "ComputeEnvironment",
    properties: { computeResources: { minvCpus: 0 } },
  },
  {
    service: "CloudFront",
    type: "Distribution",
    properties: { ViewerCertificate: { SSLSupportMethod: "sni-only" } },
  },
  {
    service: "CloudTrail",
    type: "Trail",
    properties: { EventSelectors: [{ DataResources: [] }] },
  },
  { service: "IAM", type: "User", properties: {} },
  { service: "ElasticBeanstalk", type: "Application", properties: {} },
  { service: "SecretsManager", type: "SecretRotation", properties: {} },
];

const config = { region: "us-east-1" };

const readSpecs = pipe(
  (service) => import(`../${service}/index.js`),
  callProp("default", { config })
);

const readUnknown = pipe(
  readSpecs,
  filter(pipe(get("cost"), isNil)),
  pluck("type"),
  sort()
);

const readMonthly = ({ service, type, properties }) =>
  pipe(
    service,
    readSpecs,
    find(eq(get("type"), type)),
    callProp("cost", { config, dependencies: () => ({}) }),
    applyTo(properties),
    pluck("monthly")
  );

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const assertMonthly = (expected) => pipe(readMonthly, assertEqual(expected));

describe("the services which bill their usage", () => {
  it("do not tell the price of what bills by itself", () =>
    pipe(
      UNKNOWN,
      map((_, service) => readUnknown(service)),
      assertEqual(UNKNOWN)
    ));

  it("do not know the price with these properties", () =>
    pipe(USAGES, forEach(assertMonthly([NaN]))));

  it("are free otherwise", () => pipe(FREE, forEach(assertMonthly([]))));
});
