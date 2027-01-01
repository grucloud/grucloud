import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  applyTo,
  endsWith,
  eq,
  find,
  get,
  match,
  or,
  pipe,
  switchCase,
  tap,
} from "riocuru";
import { createSpec } from "@grucloud/core/SpecDefault.js";
import { GcpIamBinding } from "../resources/iam/GcpIamBinding.js";
import { GcpBucket } from "../resources/storage/GcpBucket.js";

const config = {
  projectId: "my-project",
  region: "europe-west4",
  zone: "europe-west4-a",
  accessToken: () => "my-token",
};

const BINDING = { role: "roles/viewer", members: ["user:a@example.com"] };

const OTHER = { role: "roles/editor", members: ["user:b@example.com"] };

const BUCKET = { id: "my-bucket", name: "my-bucket" };

const isPolicy = match(/iam$|getIamPolicy$/);

// Google answers with this policy, and with a bucket for the other requests.
const mockFetch = ({ t, policy }) =>
  t.mock.method(
    globalThis,
    "fetch",
    pipe(switchCase(isPolicy, policy, BUCKET), Response.json)
  );

const isPolicyWritten = or(
  pipe(get("arguments.0"), endsWith(":setIamPolicy")),
  eq(get("arguments.1.method"), "PUT")
);

const readWritten = pipe(
  () => globalThis.fetch.mock.calls,
  find(isPolicyWritten),
  get("arguments.1.body"),
  JSON.parse
);

// The clients keep the fetch which exists when they are created: after the mock.
const createBinding = pipe(
  tap(mockFetch),
  () => ({ spec: {}, config }),
  GcpIamBinding,
  get("create"),
  applyTo({ payload: BINDING }),
  readWritten,
  get("policy.bindings")
);

const BUCKET_SPEC = {
  type: "Bucket",
  group: "storage",
  groupType: "storage::Bucket",
  baseUrl: "https://storage.googleapis.com/storage/v1",
  methods: { get: { path: "b/{bucket}" } },
};

const createBucket = pipe(
  tap(mockFetch),
  () => BUCKET_SPEC,
  createSpec({ config }),
  (spec) => ({ spec, config }),
  GcpBucket,
  get("create"),
  applyTo({
    name: "my-bucket",
    payload: { name: "my-bucket", iam: { bindings: [BINDING] } },
  }),
  readWritten,
  get("bindings")
);

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

describe("The bindings of Google", () => {
  it("are added to the ones of the project", (t) =>
    pipe(
      { t, policy: { bindings: [OTHER] } },
      createBinding,
      assertEqual([OTHER, BINDING])
    ));

  it("are added to a project without bindings", (t) =>
    pipe({ t, policy: { etag: "a" } }, createBinding, assertEqual([BINDING])));

  it("are added to the ones of a bucket", (t) =>
    pipe(
      { t, policy: { bindings: [OTHER] } },
      createBucket,
      assertEqual([OTHER, BINDING])
    ));

  it("are added to a bucket without bindings", (t) =>
    pipe({ t, policy: { etag: "a" } }, createBucket, assertEqual([BINDING])));
});
