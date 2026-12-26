import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { applyTo, get, pipe } from "riocuru";
import { AwsClient } from "../../AwsClient.js";
import { WorkSpacesWebPortal } from "../WorkSpacesWebPortal.js";

const spec = { ...WorkSpacesWebPortal(), groupType: "WorkSpacesWeb::Portal" };

const PORTAL = { portalArn: "arn:portal/1", displayName: "my-portal" };

const toEndpoint = ({ portalStatus }) => ({
  createPortal: () => PORTAL,
  getPortal: () => ({ portal: { ...PORTAL, portalStatus } }),
  listTagsForResource: () => ({ tags: [] }),
});

const createPortal = (live) =>
  pipe(
    { endpoint: () => toEndpoint(live) },
    get("endpoint"),
    AwsClient({ spec, config: { region: "us-east-1" } }),
    ({ create, getById }) =>
      create({ ...spec.create, getById: getById(spec.getById) }),
    applyTo({
      name: "my-portal",
      payload: { displayName: "my-portal" },
      programOptions: {},
      resolvedDependencies: {},
      dependencies: () => ({}),
      lives: {},
    }),
    get("displayName")
  );

const assertEqual = (expected) => (actual) => assert.equal(actual, expected);

describe("WorkSpacesWeb::Portal", () => {
  // It becomes active with its settings, which are created after it
  it("is created when it has no settings yet", () =>
    pipe(
      { portalStatus: "Incomplete" },
      createPortal,
      assertEqual("my-portal")
    ));

  it("is created when it is active", () =>
    pipe({ portalStatus: "Active" }, createPortal, assertEqual("my-portal")));
});
