import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { applyTo, assign, pipe, tap } from "riocuru";
import { OrganisationsPolicy } from "../OrganisationsPolicy.js";

const config = { providerName: "aws" };

const createLives = (organisations) => ({
  getByType:
    ({ type, group }) =>
    () =>
      ({ "Organisations::Organisation": organisations }[`${group}::${type}`]),
});

const list = ({ listPolicies, organisations }) =>
  pipe(
    {
      endpoint: () => ({ listPolicies }),
      getById: () => () => ({}),
      config,
    },
    OrganisationsPolicy({}).getList,
    applyTo({ lives: createLives(organisations) })
  );

const countRequests = pipe(
  assign({ listPolicies: ({ t }) => t.mock.fn(() => ({ Policies: [] })) }),
  tap(list),
  ({ listPolicies }) => listPolicies.mock.callCount()
);

const assertEqual = (expected) => (actual) => assert.equal(actual, expected);

describe("Organisations Policy", () => {
  // AWS accepts few of these requests: gc then waits 30 seconds
  it("sends no request without an organization", (t) =>
    pipe({ t, organisations: [] }, countRequests, assertEqual(0)));

  it("lists each kind of policy of an organization", (t) =>
    pipe({ t, organisations: [{ id: "o-1" }] }, countRequests, assertEqual(4)));

  it("is listed after the organization", () =>
    assert.deepEqual(OrganisationsPolicy({}).dependsOnList, [
      "Organisations::Organisation",
    ]));
});
