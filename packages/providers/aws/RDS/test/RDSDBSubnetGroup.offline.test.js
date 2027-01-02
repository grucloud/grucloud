import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { get, identity, pipe, switchCase, reject, endsWith } from "riocuru";
import { AwsClient } from "../../AwsClient.js";
import { createCost } from "../../AwsCost.js";
import { RDSDBSubnetGroup } from "../RDSDBSubnetGroup.js";

const spec = RDSDBSubnetGroup({ compare: identity, cost: createCost() });

const tags = { TagList: [{ Key: "Name", Value: "my-group" }] };

const createGroup = (DBSubnetGroupName) => ({
  DBSubnetGroupName,
  DBSubnetGroupArn: `arn:aws:rds:us-east-1:000000000000:subgrp:${DBSubnetGroupName}`,
  Subnets: [{ SubnetIdentifier: "subnet-1" }],
});

const createError = (name) => Object.assign(new Error(name), { name });

const response = {
  DBSubnetGroups: [createGroup("default"), createGroup("my-group")],
};

// The tags of "default" cannot be listed
const createEndpoint = (errorName) => () => ({
  describeDBSubnetGroups: () => Promise.resolve(response),
  listTagsForResource: switchCase(
    pipe(get("ResourceName"), endsWith(":default")),
    () => pipe(errorName, createError, reject),
    () => Promise.resolve(tags)
  ),
});

const list = (endpoint) =>
  AwsClient({ spec, config: { region: "us-east-1" } })(endpoint).getList(
    spec.getList
  )({ lives: {} });

describe("RDS DBSubnetGroup", () => {
  // The AWS Emulator lists the default group, but does not find it for its tags
  it("lists the groups when the tags of one are not found", () =>
    pipe("DBSubnetGroupNotFoundFault", createEndpoint, list, (groups) => {
      assert.deepEqual(
        groups.map(({ DBSubnetGroupName, Tags }) => [DBSubnetGroupName, Tags]),
        [
          ["default", []],
          ["my-group", tags.TagList],
        ]
      );
    }));

  // Without its tags, a group would not be seen as managed by gc
  it("reports the other errors", () =>
    pipe("AccessDenied", createEndpoint, (endpoint) =>
      assert.rejects(() => list(endpoint), { name: "AccessDenied" })
    ));
});
