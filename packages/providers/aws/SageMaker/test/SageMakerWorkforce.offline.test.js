import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { callProp, eq, find, get, omit, pipe } from "riocuru";
import createSageMaker from "../SageMakerSpec.js";
import { createCost } from "../../AwsCost.js";
import { assignTags } from "../SageMakerCommon.js";
import { SageMakerWorkforce } from "../SageMakerWorkforce.js";

const spec = SageMakerWorkforce({ cost: createCost() });

const config = {
  region: "us-east-1",
  providerName: "aws",
  nameKey: "Name",
  managedByKey: "gc-managed-by",
  managedByValue: "grucloud",
  stageTagKey: "gc-stage",
  stage: "dev",
  createdByProviderKey: "gc-created-by-provider",
  projectNameKey: "gc-project-name",
  projectName: "test",
};

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const createPayload = ({ properties = {}, dependencies = {} }) =>
  pipe(
    spec,
    callProp("configDefault", {
      name: "my-workforce",
      properties,
      dependencies,
      config,
    }),
    omit(["Tags"])
  );

const COGNITO = {
  userPool: { live: { Id: "pool-1" } },
  userPoolClient: { live: { ClientId: "client-1" } },
};

const VPC = {
  vpc: { live: { VpcId: "vpc-1" } },
  subnets: [{ live: { SubnetId: "subnet-1" } }],
  securityGroups: [{ live: { GroupId: "sg-1" } }],
};

const toUpdate = (updated) =>
  spec.update.filterParams({
    payload: { WorkforceName: "my-workforce", ...updated },
    live: { WorkforceName: "my-workforce" },
    diff: { liveDiff: { updated } },
  });

const CIDRS = { SourceIpConfig: { Cidrs: ["10.0.0.0/16"] } };

const listTags = pipe(
  ({ ResourceArn }) => ({ Tags: [{ Key: "arn", Value: ResourceArn }] }),
  (output) => Promise.resolve(output)
);

const readTags = assignTags({
  buildArn: get("WorkforceArn"),
  endpoint: () => ({ listTags }),
});

describe("SageMaker::Workforce", () => {
  it("is created with a Cognito user pool", () =>
    pipe(
      { dependencies: COGNITO },
      createPayload,
      assertEqual({
        WorkforceName: "my-workforce",
        CognitoConfig: { UserPool: "pool-1", ClientId: "client-1" },
      })
    ));

  it("is created with an OIDC provider, in a VPC", () =>
    pipe(
      { properties: { OidcConfig: { ClientId: "1" } }, dependencies: VPC },
      createPayload,
      assertEqual({
        WorkforceName: "my-workforce",
        OidcConfig: { ClientId: "1" },
        WorkforceVpcConfig: {
          VpcId: "vpc-1",
          Subnets: ["subnet-1"],
          SecurityGroupIds: ["sg-1"],
        },
      })
    ));

  it("tells that the client of the user pool is missing", () =>
    assert.throws(
      () => createPayload({ dependencies: { userPool: COGNITO.userPool } }),
      /needs a userPoolClient/
    ));

  it("waits until it is active", () => {
    assert(spec.create.isInstanceUp({ Status: "Active" }));
    assert(!spec.create.isInstanceUp({ Status: "Initializing" }));
    assert(spec.create.isInstanceError({ Status: "Failed" }));
  });

  it("only sends what changes, with its name", () =>
    pipe(
      CIDRS,
      toUpdate,
      assertEqual({ WorkforceName: "my-workforce", ...CIDRS })
    ));

  it("tells what AWS cannot change", () =>
    assert.throws(
      () => toUpdate({ CognitoConfig: { ClientId: "2" } }),
      /AWS cannot change CognitoConfig on an existing SageMaker workforce/
    ));

  it("does not write the ids of its dependencies", () =>
    pipe(
      {},
      createSageMaker,
      find(eq(get("type"), "Workforce")),
      get("omitProperties"),
      (omitted) => {
        assert(omitted.includes("CognitoConfig"));
        assert(omitted.includes("Status"));
      }
    ));

  // SageMaker refuses "ResourceARN": the tags were always empty
  it("reads its tags", () =>
    pipe(
      { WorkforceArn: "arn:workforce" },
      readTags,
      get("Tags"),
      assertEqual([{ Key: "arn", Value: "arn:workforce" }])
    ));
});
