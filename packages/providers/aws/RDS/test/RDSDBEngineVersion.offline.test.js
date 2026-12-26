import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  all,
  applyTo,
  assign,
  callProp,
  eq,
  every,
  get,
  includes,
  pipe,
  pluck,
  switchCase,
} from "riocuru";
import { AwsClient } from "../../AwsClient.js";
import { RDSDBEngineVersion } from "../RDSDBEngineVersion.js";

const config = { region: "us-east-1" };

const CUSTOM = {
  Engine: "custom-oracle-ee",
  EngineVersion: "19.my-version",
  Image: { Status: "active" },
};

const PAGES = {
  first: { DBEngineVersions: [], Marker: "second" },
  second: { DBEngineVersions: [CUSTOM] },
};

const rejectWith = ({ name, message }) =>
  Promise.reject(Object.assign(new Error(message), { name }));

// What AWS answers when an account has no version of a custom engine
const UNRECOGNIZED = {
  name: "InvalidParameterValue",
  message: "Unrecognized engine name: custom-oracle-ee",
};

const describeVersions = switchCase(
  eq(get("Engine"), CUSTOM.Engine),
  ({ Marker = "first" }) => PAGES[Marker],
  () => rejectWith(UNRECOGNIZED)
);

const createClient = ({ describeDBEngineVersions }) =>
  AwsClient({ spec: RDSDBEngineVersion(), config })(() => ({
    describeDBEngineVersions,
  }));

const list = pipe(
  all({ client: createClient }),
  RDSDBEngineVersion().getList,
  applyTo({ lives: {} })
);

const listWith = pipe(
  (t) => ({ describeDBEngineVersions: t.mock.fn(describeVersions) }),
  assign({ versions: list }),
  assign({
    engines: pipe(
      get("describeDBEngineVersions.mock.calls"),
      pluck("arguments[0].Engine")
    ),
  })
);

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const BAD_FILTER = { name: "InvalidParameterValue", message: "Bad filter" };

const rejectAll = () => rejectWith(BAD_FILTER);

describe("RDS DBEngineVersion", () => {
  it(
    "lists the custom versions",
    pipe(
      listWith,
      get("versions"),
      pluck("EngineVersion"),
      assertEqual(["19.my-version"])
    )
  );

  // The catalogue of AWS has many pages
  it(
    "only asks for the custom engines",
    pipe(
      listWith,
      get("engines"),
      all({
        withSqlServer: includes("custom-sqlserver-ee"),
        onlyCustom: every(callProp("startsWith", "custom-")),
      }),
      assertEqual({ withSqlServer: true, onlyCustom: true })
    )
  );

  it("reports the other errors", () =>
    assert.rejects(
      () => list({ describeDBEngineVersions: rejectAll }),
      BAD_FILTER
    ));
});
