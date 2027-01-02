import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { get, pipe } from "riocuru";
import { GrafanaWorkspace } from "../GrafanaWorkspace.js";

const AUTHENTICATION = { authentication: { providers: ["AWS_SSO"] } };

const config = {
  region: "us-east-1",
  partition: "aws",
  accountId: () => "123456789012",
};

const readWorkspace = ({ status, describeWorkspaceAuthentication }) =>
  GrafanaWorkspace().getById.decorate({
    endpoint: () => ({ describeWorkspaceAuthentication }),
    config,
  })({
    id: "g-1",
    name: "my-workspace",
    status,
    authentication: { providers: ["AWS_SSO"] },
  });

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

describe("a workspace of Grafana", () => {
  it("is read with its authentication", () =>
    pipe(
      {
        status: "ACTIVE",
        describeWorkspaceAuthentication: () => Promise.resolve(AUTHENTICATION),
      },
      readWorkspace,
      get("authentication"),
      assertEqual(AUTHENTICATION)
    ));

  // AWS answers with a ConflictException
  it("is read while it is deleted", () =>
    pipe(
      {
        status: "DELETING",
        describeWorkspaceAuthentication: () =>
          Promise.reject(new Error("ConflictException")),
      },
      readWorkspace,
      get("status"),
      assertEqual("DELETING")
    ));
});
