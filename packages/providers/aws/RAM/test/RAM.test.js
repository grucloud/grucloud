import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("RAM", async function () {
  it("Permission", () =>
    pipe([
      () => ({
        groupType: "RAM::Permission",
        livesNotFound: ({ config }) => [
          {
            permissionArn: `arn:${config.partition}:ram:${
              config.region
            }:${config.accountId()}:permission/e4b6b5bd-74db-4776-9967-dc13aa3b2807`,
          },
        ],
      }),
      awsResourceTest,
    ])());
  it("PrincipalAssociation", () =>
    pipe([
      () => ({
        groupType: "RAM::PrincipalAssociation",
        livesNotFound: ({ config }) => [
          {
            resourceShareArn: `arn:${config.partition}:ram:${
              config.region
            }:${config.accountId()}:resource-share/e4b6b5bd-74db-4776-9967-dc13aa3b2807`,
            associatedEntity: "123456789012",
          },
        ],
      }),
      awsResourceTest,
    ])());
  it("ResourceAssociation", () =>
    pipe([
      () => ({
        groupType: "RAM::ResourceAssociation",
        livesNotFound: ({ config }) => [
          {
            resourceShareArn: `arn:${config.partition}:ram:${
              config.region
            }:${config.accountId()}:resource-share/e4b6b5bd-74db-4776-9967-dc13aa3b2807`,
            associatedEntity: `arn:${config.partition}:ec2:${
              config.region
            }:${config.accountId()}:subnet/subnet-02635c742ca4543ba`,
          },
        ],
      }),
      awsResourceTest,
    ])());
  it("ResourceShare", () =>
    pipe([
      () => ({
        groupType: "RAM::ResourceShare",
        livesNotFound: ({ config }) => [
          {
            resourceShareArn: `arn:${config.partition}:ram:${
              config.region
            }:${config.accountId()}:resource-share/e4b6b5bd-74db-4776-9967-dc13aa3b2807`,
          },
        ],
      }),
      awsResourceTest,
    ])());
});
