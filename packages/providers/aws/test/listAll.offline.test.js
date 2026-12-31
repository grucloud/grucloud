import assert from "node:assert/strict";
import { describe, it, mock } from "node:test";
import { eq, get, identity, keys, map, pipe, pluck, size, tap } from "riocuru";
import { AutoScalingNotification } from "../AutoScaling/AutoScalingNotification.js";
import { deleteRecords } from "../Route53/Route53HostedZone.js";
import { SSOAdminAccountAssignment } from "../SSOAdmin/SSOAdminAccountAssignment.js";
import { VpcLatticeAccessLogSubscription } from "../VpcLattice/VpcLatticeAccessLogSubscription.js";
import { WAFV2IPSet } from "../WAFv2/WAFV2IPSet.js";

const config = { region: "us-east-1", providerName: "aws" };

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

// Answers the first page, or the page of the token
const answerPages =
  ({ input, pages }) =>
  (params) =>
    Promise.resolve(pages[params[input] ?? "first"]);

const list = ({ createSpec, operations, live }) =>
  createSpec({}).getList({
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
});
