import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, it } from "node:test";
import {
  assign,
  evolve,
  forEach,
  get,
  identity,
  noop,
  pipe,
  tap,
} from "riocuru";
import { BatchJobQueue } from "../Batch/BatchJobQueue.js";
import { CloudWatchLogsResourcePolicy } from "../CloudWatchLogs/CloudWatchLogsResourcePolicy.js";
import { CloudWatchLogsSubscriptionFilter } from "../CloudWatchLogs/CloudWatchLogsSubscriptionFilter.js";
import { CognitoIdentityServiceProviderUserPool } from "../CognitoIdentityServiceProvider/CognitoIdentityServiceProviderUserPool.js";
import { CognitoIdentityServiceProviderUserPoolDomain } from "../CognitoIdentityServiceProvider/CognitoIdentityServiceProviderUserPoolDomain.js";
import { LightsailDatabase } from "../Lightsail/LightsailDatabase.js";
import createBatch from "../Batch/BatchSpec.js";
import createCloudWatchLogs from "../CloudWatchLogs/CloudWatchLogsSpec.js";
import createCognito from "../CognitoIdentityServiceProvider/CognitoIdentityServiceProviderSpec.js";
import createLightsail from "../Lightsail/LightsailSpec.js";
import { generateCode } from "../gencodeTester.js";
import { readOmitted } from "../omittedTester.js";
import { createCost } from "../AwsCost.js";

const compare = () => identity;

const SERVICES = {
  Batch: createBatch,
  CloudWatchLogs: createCloudWatchLogs,
  CognitoIdentityServiceProvider: createCognito,
  Lightsail: createLightsail,
};

const CONTEXT = { compare, cost: createCost() };

const createSpec = ({ createResource, group }) =>
  pipe(
    CONTEXT,
    createResource,
    (spec) => ({
      ...spec,
      ...readOmitted({ createSpecs: SERVICES[group], type: spec.type }),
    }),
    assign({
      group: () => group,
      groupType: ({ type }) => `${group}::${type}`,
    })
  );

const assertMatch = (expected) => (actual) => assert.match(actual, expected);

const readCode = (directory) =>
  readFile(path.join(directory, "resources.js"), "utf-8");

const generate = ({ t, live, ...options }) =>
  pipe(
    options,
    createSpec,
    (spec) => ({ spec, lives: [live] }),
    tap(() => t.mock.method(console, "log", noop)),
    generateCode,
    readCode
  );

const jobQueue = {
  createResource: BatchJobQueue,
  group: "Batch",
  live: {
    jobQueueName: "queue",
    jobQueueArn: "arn:queue",
    computeEnvironmentOrder: [],
    priority: 1,
    jobQueueType: "ECS_FARGATE",
    jobStateTimeLimitActions: [],
    serviceEnvironmentOrder: [],
  },
};

const userPool = {
  createResource: CognitoIdentityServiceProviderUserPool,
  group: "CognitoIdentityServiceProvider",
  live: {
    Id: "pool-id",
    PoolName: "pool",
    Policies: { SignInPolicy: { AllowedFirstAuthFactors: ["PASSWORD"] } },
  },
};

const domain = {
  createResource: CognitoIdentityServiceProviderUserPoolDomain,
  group: "CognitoIdentityServiceProvider",
  live: { Domain: "my-domain", UserPoolId: "pool-id", ManagedLoginVersion: 1 },
};

const subscriptionFilter = {
  createResource: CloudWatchLogsSubscriptionFilter,
  group: "CloudWatchLogs",
  live: {
    filterName: "filter",
    logGroupName: "log-group",
    applyOnTransformedLogs: false,
  },
};

const withLive = (properties) =>
  evolve({ live: (live) => ({ ...live, ...properties }) });

// What AWS adds to the resources by itself: it would change resources.js after each deployment.
const LEFT_OUT = [
  { ...jobQueue, omitted: /jobQueueType|jobStateTime|serviceEnvironment/ },
  { ...userPool, omitted: /SignInPolicy|Policies/ },
  { ...domain, omitted: /ManagedLoginVersion/ },
  { ...subscriptionFilter, omitted: /applyOnTransformedLogs/ },
  {
    createResource: CloudWatchLogsResourcePolicy,
    group: "CloudWatchLogs",
    live: {
      policyName: "policy",
      policyDocument: { Version: "2012-10-17", Statement: [] },
      policyScope: "ACCOUNT",
    },
    omitted: /policyScope/,
  },
  {
    // The version comes from the blueprint, and AWS upgrades it.
    createResource: LightsailDatabase,
    group: "Lightsail",
    live: {
      relationalDatabaseName: "database",
      relationalDatabaseBlueprintId: "postgres_14",
      arn: "arn:database",
      engineVersion: "14.25",
    },
    omitted: /engineVersion/,
  },
];

// What the user chooses must stay.
const KEPT = [
  {
    ...pipe(
      jobQueue,
      withLive({
        jobStateTimeLimitActions: [
          { reason: "slow", state: "RUNNABLE", maxTimeSeconds: 600 },
        ],
      })
    ),
    expected: /maxTimeSeconds: 600/,
  },
  {
    ...pipe(
      userPool,
      withLive({
        Policies: {
          SignInPolicy: { AllowedFirstAuthFactors: ["PASSWORD", "WEB_AUTHN"] },
        },
      })
    ),
    expected: /AllowedFirstAuthFactors: \["PASSWORD", "WEB_AUTHN"\]/,
  },
  {
    ...pipe(domain, withLive({ ManagedLoginVersion: 2 })),
    expected: /ManagedLoginVersion: 2/,
  },
  {
    ...pipe(subscriptionFilter, withLive({ applyOnTransformedLogs: true })),
    expected: /applyOnTransformedLogs: true/,
  },
];

const nameOf = get("createResource.name");

const testLeftOut = ({ omitted, ...options }) =>
  it(`${nameOf(options)}: leaves out ${omitted.source}`, (t) =>
    pipe({ ...options, t }, generate, (code) => {
      assert.match(code, /group: "/);
      assert.doesNotMatch(code, omitted);
    }));

const testKept = ({ expected, ...options }) =>
  it(`${nameOf(options)}: keeps ${expected.source}`, (t) =>
    pipe({ ...options, t }, generate, assertMatch(expected)));

describe("gencode and the defaults of AWS", () => {
  pipe(LEFT_OUT, forEach(testLeftOut));
  pipe(KEPT, forEach(testKept));
});
