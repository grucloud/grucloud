import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { eq, find, get, pipe } from "riocuru";
import createDynamoDB from "../DynamoDB/DynamoDBSpec.js";
import createEFS from "../EFS/EFSSpec.js";
import createKinesis from "../Kinesis/KinesisSpec.js";
import createKMS from "../KMS/KmsSpec.js";
import createMacie2 from "../Macie2/Macie2Spec.js";
import createQuickSight from "../QuickSight/QuickSightSpec.js";
import { findReadOnlyFields } from "../scripts/readOnlyFields.js";

const REQUIRED = { traits: { "smithy.api#required": {} } };

const toStructure = (members) => ({ type: "structure", members });

const TEXT = { target: "string" };

const SHAPES = {
  "my#CreateThing": { input: { target: "CreateInput" } },
  "my#UpdateThing": { input: { target: "UpdateInput" } },
  "my#DescribeThings": { output: { target: "DescribeOutput" } },
  CreateInput: toStructure({ Name: TEXT, Rules: { target: "NewRules" } }),
  UpdateInput: toStructure({
    ThingId: { ...TEXT, ...REQUIRED },
    Mode: TEXT,
  }),
  DescribeOutput: toStructure({ Things: { target: "Things" } }),
  Things: { type: "list", member: { target: "Thing" } },
  Thing: toStructure({
    ThingId: TEXT,
    Name: TEXT,
    Mode: TEXT,
    Status: TEXT,
    Rules: { target: "Rules" },
  }),
  NewRules: { type: "list", member: { target: "NewRule" } },
  NewRule: toStructure({ Port: TEXT, Parent: { target: "NewRule" } }),
  Rules: { type: "list", member: { target: "Rule" } },
  Rule: toStructure({ Port: TEXT, State: TEXT }),
};

// create wants { GroupName, Settings: { Size }, Memory }
const WRAPPED_SHAPES = {
  "my#CreateGroup": { input: { target: "CreateGroupInput" } },
  "my#DescribeGroup": { output: { target: "DescribeGroupOutput" } },
  "my#ListGroups": { output: { target: "ListGroupsOutput" } },
  CreateGroupInput: toStructure({
    GroupName: TEXT,
    Settings: { target: "Settings" },
    Memory: TEXT,
  }),
  Settings: toStructure({ Size: TEXT }),
  DescribeGroupOutput: toStructure({ Group: { target: "Group" } }),
  Group: toStructure({
    Name: TEXT,
    Size: TEXT,
    Configuration: { target: "Configuration" },
    Tags: TEXT,
    CreatedAt: TEXT,
  }),
  Configuration: toStructure({ Memory: TEXT }),
  ListGroupsOutput: toStructure({ Items: TEXT, NextToken: TEXT }),
};

const READ = { method: "describeThings", field: "Things" };

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const getOmitted = ({ createSpecs, type }) =>
  pipe({}, createSpecs, find(eq(get("type"), type)), get("omitProperties"));

describe("read-only fields", () => {
  it("finds the fields that create and update do not accept, and the id", () =>
    pipe(
      {
        shapes: SHAPES,
        operations: {
          create: "createThing",
          read: READ,
          update: "updateThing",
        },
      },
      findReadOnlyFields,
      assertEqual(["ThingId", "Status", "Rules[].State"])
    ));

  it("finds the fields of a resource that AWS cannot update", () =>
    pipe(
      {
        shapes: SHAPES,
        operations: { create: "createThing", read: READ, update: "updateNone" },
      },
      findReadOnlyFields,
      assertEqual(["ThingId", "Mode", "Status", "Rules[].State"])
    ));

  it("leaves the fields which create accepts elsewhere, and the tags", () =>
    pipe(
      {
        shapes: WRAPPED_SHAPES,
        operations: {
          create: "createGroup",
          read: { method: "describeGroup", field: "Group" },
          update: "updateNone",
        },
      },
      findReadOnlyFields,
      assertEqual(["CreatedAt"])
    ));

  it("does not take a page for a resource", () =>
    pipe(
      {
        shapes: WRAPPED_SHAPES,
        operations: {
          create: "createGroup",
          read: { method: "listGroups" },
          update: "updateNone",
        },
      },
      findReadOnlyFields,
      assertEqual([])
    ));

  it("omits the read-only fields, and the ones of the resource", () =>
    pipe(
      { createSpecs: createEFS, type: "FileSystem" },
      getOmitted,
      (omitted) => {
        assert(omitted.includes("SizeInBytes"));
        assert(omitted.includes("CreationToken"));
      }
    ));

  it("keeps the zone, which gives its name to a mount target", () =>
    pipe(
      { createSpecs: createEFS, type: "MountTarget" },
      getOmitted,
      (omitted) => {
        assert(omitted.includes("NetworkInterfaceId"));
        assert(!omitted.includes("AvailabilityZoneName"));
      }
    ));

  it("keeps what only the update of a table accepts", () =>
    pipe(
      { createSpecs: createDynamoDB, type: "Table" },
      getOmitted,
      (omitted) => {
        assert(omitted.includes("GlobalSecondaryIndexes[].IndexStatus"));
        assert(!omitted.includes("MultiRegionConsistency"));
      }
    ));

  it("keeps the retention and the encryption of a Kinesis stream", () =>
    pipe(
      { createSpecs: createKinesis, type: "Stream" },
      getOmitted,
      (omitted) => {
        assert(omitted.includes("StreamStatus"));
        assert(!omitted.includes("RetentionPeriodHours"));
        assert(!omitted.includes("EncryptionType"));
        assert(!omitted.includes("KeyId"));
      }
    ));

  it("keeps the state of a KMS key, which can be disabled", () =>
    pipe({ createSpecs: createKMS, type: "Key" }, getOmitted, (omitted) => {
      assert(omitted.includes("KeyState"));
      assert(!omitted.includes("Enabled"));
    }));

  it("keeps the email of a Macie member, which create accepts in its account", () =>
    pipe(
      { createSpecs: createMacie2, type: "Member" },
      getOmitted,
      (omitted) => {
        assert(omitted.includes("relationshipStatus"));
        assert(!omitted.includes("email"));
      }
    ));

  it("keeps the schedule of a QuickSight refresh, which create nests", () =>
    pipe(
      { createSpecs: createQuickSight, type: "RefreshSchedule" },
      getOmitted,
      (omitted) => {
        assert(omitted.includes("Arn"));
        assert(!omitted.includes("ScheduleFrequency"));
        assert(!omitted.includes("RefreshType"));
      }
    ));
});
