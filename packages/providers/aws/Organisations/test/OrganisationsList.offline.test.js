import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { all, assign, get, pipe } from "riocuru";
import { AwsClient } from "../../AwsClient.js";
import { OrganisationsAccount } from "../OrganisationsAccount.js";
import { OrganisationsOrganisation } from "../OrganisationsOrganisation.js";
import { OrganisationsRoot } from "../OrganisationsRoot.js";

const config = { region: "us-east-1" };

const failWith = (name) => () => Promise.reject({ name, message: name });

const createEndpoint = (name) => () => ({
  listAccounts: failWith(name),
  describeOrganization: failWith(name),
  listRoots: failWith(name),
});

const toSpec = pipe(
  ({ createSpec }) => createSpec({}),
  assign({ groupType: ({ type }) => `Organisations::${type}` })
);

const listWith = pipe(
  all({ spec: toSpec, endpoint: pipe(get("error"), createEndpoint) }),
  ({ spec, endpoint }) =>
    AwsClient({ spec, config })(endpoint).getList(spec.getList)({ lives: {} })
);

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const isEmptyWithoutOrganization = (createSpec) => () =>
  pipe(
    { createSpec, error: "AWSOrganizationsNotInUseException" },
    listWith,
    assertEqual([])
  );

describe("an account which is not in an organization", () => {
  it("has no account", isEmptyWithoutOrganization(OrganisationsAccount));

  it(
    "has no organization",
    isEmptyWithoutOrganization(OrganisationsOrganisation)
  );

  it("has no root", isEmptyWithoutOrganization(OrganisationsRoot));

  it("reports the other errors", () =>
    assert.rejects(
      () =>
        listWith({
          createSpec: OrganisationsAccount,
          error: "ServiceException",
        }),
      { name: "ServiceException" }
    ));
});
