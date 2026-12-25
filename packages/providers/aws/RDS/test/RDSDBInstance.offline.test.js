import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { get, identity, pick, pipe } from "riocuru";
import { configProviderDefault } from "@grucloud/core/Common.js";
import { RDSDBInstance } from "../RDSDBInstance.js";

const { configDefault } = RDSDBInstance({ compare: identity });

const config = {
  ...configProviderDefault,
  providerName: "aws",
  projectName: "test",
  stage: "dev",
};

const properties = {
  DBClusterIdentifier: "my-cluster",
  DBInstanceClass: "db.serverless",
};

const toPayload = (dependencies) =>
  configDefault({
    name: "my-instance",
    namespace: "",
    properties,
    dependencies,
    config,
  });

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

describe("RDS::DBInstance", () => {
  // The security groups are the ones of the cluster.
  it("accepts an instance of a cluster without security groups", () =>
    pipe(
      { dbCluster: {} },
      toPayload,
      get("DBInstanceIdentifier"),
      assertEqual("my-instance")
    ));

  it("sets the subnet group and the security groups", () =>
    pipe(
      {
        dbSubnetGroup: { config: { DBSubnetGroupName: "my-subnets" } },
        securityGroups: [
          {
            type: "SecurityGroup",
            group: "EC2",
            live: { GroupId: "sg-1" },
            config: {},
          },
        ],
      },
      toPayload,
      pick(["DBSubnetGroupName", "VpcSecurityGroupIds"]),
      assertEqual({
        DBSubnetGroupName: "my-subnets",
        VpcSecurityGroupIds: ["sg-1"],
      })
    ));

  it("accepts an instance without security groups", () =>
    pipe({}, toPayload, get("VpcSecurityGroupIds"), assertEqual(undefined)));
});
