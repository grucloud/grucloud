import assert from "node:assert/strict";
import { describe, it, mock } from "node:test";
import {
  all,
  eq,
  get,
  identity,
  keys,
  map,
  pipe,
  pluck,
  size,
  tap,
} from "riocuru";
import { RestApi } from "../APIGateway/RestApi.js";
import { createCost } from "../AwsCost.js";
import { AutoScalingNotification } from "../AutoScaling/AutoScalingNotification.js";
import { EC2ManagedPrefixList } from "../EC2/EC2ManagedPrefixList.js";
import { deleteRecords } from "../Route53/Route53HostedZone.js";
import { SSOAdminAccountAssignment } from "../SSOAdmin/SSOAdminAccountAssignment.js";
import { VpcLatticeAccessLogSubscription } from "../VpcLattice/VpcLatticeAccessLogSubscription.js";
import { VpcLatticeTargetGroup } from "../VpcLattice/VpcLatticeTargetGroup.js";
import { WAFV2IPSet } from "../WAFv2/WAFV2IPSet.js";

const config = { region: "us-east-1", providerName: "aws" };

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const answer = (page) => () => Promise.resolve(page);

// Answers the first page, or the page of the token
const answerPages =
  ({ input, pages }) =>
  (params) =>
    Promise.resolve(pages[params[input] ?? "first"]);

const list = ({ createSpec, operations, live }) =>
  createSpec({ cost: createCost() }).getList({
    config,
    endpoint: () => operations,
    getById: () => identity,
  })({ config, lives: { getByType: () => () => [{ id: "id-1", live }] } });

const IP_SETS = {
  createSpec: WAFV2IPSet,
  operations: {
    listIPSets: answerPages({
      input: "NextMarker",
      pages: {
        first: { IPSets: [{ Name: "a" }], NextMarker: "2" },
        2: { IPSets: [{ Name: "b" }] },
      },
    }),
  },
};

const ACCESS_LOGS = {
  createSpec: VpcLatticeAccessLogSubscription,
  operations: {
    listAccessLogSubscriptions: answerPages({
      input: "nextToken",
      pages: {
        first: { items: [{ id: "a" }], nextToken: "2" },
        2: { items: [{ id: "b" }] },
      },
    }),
  },
};

const ASSIGNMENTS = {
  createSpec: SSOAdminAccountAssignment,
  live: { AccountIds: ["1"], PermissionSetArn: "arn", InstanceArn: "sso" },
  operations: {
    listAccountAssignments: answerPages({
      input: "NextToken",
      pages: {
        first: { AccountAssignments: [{ PrincipalId: "a" }], NextToken: "2" },
        2: { AccountAssignments: [{ PrincipalId: "b" }] },
      },
    }),
  },
};

const toNotification = (NotificationType) => ({
  AutoScalingGroupName: "asg",
  TopicARN: "topic",
  NotificationType,
});

// The types of the same topic, on two pages
const NOTIFICATIONS = {
  createSpec: AutoScalingNotification,
  operations: {
    describeNotificationConfigurations: answerPages({
      input: "NextToken",
      pages: {
        first: {
          NotificationConfigurations: [toNotification("launch")],
          NextToken: "2",
        },
        2: { NotificationConfigurations: [toNotification("terminate")] },
      },
    }),
  },
};

const toRecords = pipe(
  map((index) => ({ Name: `r${index}.a.com.`, Type: "A" })),
  (records) => [{ Name: "a.com.", Type: "NS" }, ...records]
);

const RECORDS = pipe({ length: 650 }, Array.from, keys, toRecords);

const toRecordPage = ({ start, end }) => ({
  ResourceRecordSets: RECORDS.slice(start, end),
  IsTruncated: Boolean(RECORDS[end]),
  NextRecordName: RECORDS[end]?.Name,
  NextRecordType: RECORDS[end]?.Type,
});

const findRecord = (isRecord) => RECORDS.findIndex(isRecord);

// 300 records from the one which is asked, as AWS does
const listResourceRecordSets = pipe(
  get("StartRecordName", "a.com."),
  (name) => eq(get("Name"), name),
  findRecord,
  (start) => ({ start, end: start + 300 }),
  toRecordPage,
  (page) => Promise.resolve(page)
);

const createZoneOperations = () => ({
  listResourceRecordSets,
  changeResourceRecordSets: mock.fn(() => Promise.resolve({})),
});

const deleteZoneRecords = tap((operations) =>
  pipe(
    { Id: "Z1", Name: "a.com." },
    deleteRecords({ endpoint: () => operations })
  )
);

// The details of a resource: decorate reads them
const readDetails = ({ createSpec, operations, live }) =>
  createSpec({ compare: () => identity, cost: createCost() }).getById.decorate({
    config: { ...config, partition: "aws", accountId: () => "1" },
    endpoint: () => operations,
  })(live);

const PREFIX_LIST = {
  createSpec: EC2ManagedPrefixList,
  live: { PrefixListId: "pl-1" },
  operations: {
    getManagedPrefixListEntries: answerPages({
      input: "NextToken",
      pages: {
        first: { Entries: [{ Cidr: "10.0.0.0/16" }], NextToken: "2" },
        2: { Entries: [{ Cidr: "10.1.0.0/16" }] },
      },
    }),
  },
};

const TARGET_GROUP = {
  createSpec: VpcLatticeTargetGroup,
  live: { id: "tg-1", arn: "arn" },
  operations: {
    listTagsForResource: answer({ tags: {} }),
    listTargets: answerPages({
      input: "nextToken",
      pages: {
        first: { items: [{ id: "i-1" }], nextToken: "2" },
        2: { items: [{ id: "i-2" }] },
      },
    }),
  },
};

const REST_API = {
  createSpec: RestApi,
  live: { id: "api", name: "api", endpointConfiguration: {} },
  operations: {
    getResources: answer({ items: [] }),
    getAuthorizers: answer({ items: [] }),
    getModels: answerPages({
      input: "position",
      pages: {
        first: { items: [{ name: "Pet", schema: "{}" }], position: "2" },
        2: { items: [{ name: "Cat", schema: "{}" }] },
      },
    }),
    getDeployments: answerPages({
      input: "position",
      pages: {
        first: { items: [{ id: "d1" }], position: "2" },
        2: { items: [{ id: "d2" }] },
      },
    }),
  },
};

describe("the resources with their own list", () => {
  it("reads all the pages of the WAF IP sets of each scope", () =>
    pipe(IP_SETS, list, pluck("Name"), assertEqual(["a", "b", "a", "b"])));

  it("reads the access log subscriptions, not lists of them", () =>
    pipe(ACCESS_LOGS, list, pluck("id"), assertEqual(["a", "b", "a", "b"])));

  it("reads all the pages of the SSO account assignments", () =>
    pipe(ASSIGNMENTS, list, pluck("PrincipalId"), assertEqual(["a", "b"])));

  it("groups the notifications of all the pages", () =>
    pipe(
      NOTIFICATIONS,
      list,
      pluck("NotificationTypes"),
      assertEqual([["launch", "terminate"]])
    ));

  it(
    "deletes all the records of a hosted zone, in batches",
    pipe(
      createZoneOperations,
      deleteZoneRecords,
      get("changeResourceRecordSets.mock.calls"),
      pluck("arguments.0.ChangeBatch.Changes"),
      map(size),
      assertEqual([300, 300, 50])
    )
  );

  it("reads all the entries of a prefix list", () =>
    pipe(
      PREFIX_LIST,
      readDetails,
      get("Entries"),
      pluck("Cidr"),
      assertEqual(["10.0.0.0/16", "10.1.0.0/16"])
    ));

  it("reads all the targets of a VPC Lattice target group", () =>
    pipe(
      TARGET_GROUP,
      readDetails,
      get("targets"),
      pluck("id"),
      assertEqual(["i-1", "i-2"])
    ));

  it("reads all the models and deployments of a REST API", () =>
    pipe(
      REST_API,
      readDetails,
      all({
        models: pipe(get("schema.components.schemas"), keys),
        deployments: pipe(get("deployments"), pluck("id")),
      }),
      assertEqual({ models: ["Cat", "Pet"], deployments: ["d1", "d2"] })
    ));
});
