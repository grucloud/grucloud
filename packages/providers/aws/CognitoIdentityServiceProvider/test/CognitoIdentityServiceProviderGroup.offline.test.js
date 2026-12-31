import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { applyTo, assign, get, pipe, reject, switchCase } from "riocuru";
import { createSpec } from "@grucloud/core/SpecDefault.js";
import { AwsClient } from "../../AwsClient.js";
import { CognitoIdentityServiceProviderGroup } from "../CognitoIdentityServiceProviderGroup.js";

const config = { region: "us-east-1", providerName: "aws" };

const spec = pipe(
  {},
  CognitoIdentityServiceProviderGroup,
  assign({
    group: () => "CognitoIdentityServiceProvider",
    groupType: () => "CognitoIdentityServiceProvider::Group",
  }),
  createSpec({ config })
);

const USER_POOL = { id: "pool-1", name: "my-pool", live: { Id: "pool-1" } };

const GROUP = { UserPoolId: "pool-1", GroupName: "admin", Precedence: 1 };

const lives = {
  getByType: () => () => [USER_POOL],
  getById: () => () => USER_POOL,
};

const refuse = () => reject(new Error("UserPoolId must not be null"));

// AWS refuses the calls without the id of the user pool
const answer = (response) => switchCase(get("UserPoolId"), response, refuse);

const endpoint = () => ({
  listGroups: answer(() => ({ Groups: [GROUP] })),
  getGroup: answer(() => ({ Group: GROUP })),
});

const client = AwsClient({ spec, config })(endpoint);

const list = pipe(
  () => client.getById(spec.getById),
  (getById) => ({ client, config, getById }),
  spec.getList,
  applyTo({ lives, config })
);

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

describe("CognitoIdentityServiceProvider::Group", () => {
  it("lists the groups of a user pool", pipe(list, assertEqual([GROUP])));

  it("is named after its user pool and its own name", () =>
    pipe(
      GROUP,
      spec.findName({ lives, config }),
      assertEqual("my-pool::admin")
    ));

  it("has the same name in the code", () =>
    pipe(
      { GroupName: "admin" },
      spec.inferName({ dependenciesSpec: { userPool: "my-pool" } }),
      assertEqual("my-pool::admin")
    ));

  it("has an id", () =>
    pipe(GROUP, spec.findId({ lives, config }), assertEqual("pool-1::admin")));

  it("is created in its user pool", () =>
    pipe(
      {
        properties: { GroupName: "admin" },
        dependencies: { userPool: { live: { Id: "pool-1" } } },
        config,
      },
      spec.configDefault,
      get("UserPoolId"),
      assertEqual("pool-1")
    ));
});
