import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Detective", async function () {
  it("Graph", () =>
    pipe([
      () => ({
        groupType: "Detective::Graph",
        livesNotFound: ({ config }) => [
          {
            GraphArn: `arn:${config.partition}:detective:${
              config.region
            }:${config.accountId()}:graph/7ea40abc165723333fb7f3f08c8e6465`,
          },
        ],
      }),
      awsResourceTest,
    ])());
  it("InvitationAccepter", () =>
    pipe([
      () => ({
        groupType: "Detective::InvitationAccepter",
        livesNotFound: ({ config }) => [
          {
            GraphArn: `arn:${config.partition}:detective:${
              config.region
            }:${config.accountId()}:graph:7ea40abc165723333fb7f3f08c8e6465`,
          },
        ],
      }),
      awsResourceTest,
    ])());
  it("Member", () =>
    pipe([
      () => ({
        groupType: "Detective::Member",
        livesNotFound: ({ config }) => [
          {
            GraphArn: `arn:${config.partition}:detective:${
              config.region
            }:${config.accountId()}:graph/7ea40abc165723333fb7f3f08c8e6465`,
            AccountId: "1234567890",
          },
        ],
      }),
      awsResourceTest,
    ])());
  it("OrganizationAdminAccount", () =>
    pipe([
      () => ({
        groupType: "Detective::OrganizationAdminAccount",
        livesNotFound: ({ config }) => [
          {
            GraphArn: `arn:${config.partition}:detective:${
              config.region
            }:${config.accountId()}:graph/7ea40abc165723333fb7f3f08c8e6465`,
            AccountId: "1234567890",
          },
        ],
      }),
      awsResourceTest,
    ])());
  it("OrganizationConfiguration", () =>
    pipe([
      () => ({
        groupType: "Detective::OrganizationConfiguration",
        livesNotFound: ({ config }) => [
          {
            GraphArn: `arn:${config.partition}:detective:${
              config.region
            }:${config.accountId()}:graph/7ea40abc165723333fb7f3f08c8e6465`,
          },
        ],
        skipDelete: true,
      }),
      awsResourceTest,
    ])());
});
