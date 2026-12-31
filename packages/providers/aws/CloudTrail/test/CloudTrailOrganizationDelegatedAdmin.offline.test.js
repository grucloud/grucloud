import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { NodeHttpHandler } from "@grucloud/node-http-handler";
import {
  all,
  assign,
  eq,
  find,
  get,
  last,
  map,
  pipe,
  pluck,
  split,
  tap,
} from "riocuru";
import createSpecs from "../CloudTrailSpec.js";

const config = {
  region: "us-east-1",
  retryDelay: 1,
  providerName: "aws",
  credentials: { accessKeyId: "key", secretAccessKey: "secret" },
};

const ACCOUNT = "111122223333";

const lives = { getById: () => () => ({ name: "security" }) };

const ADMINS = { DelegatedAdministrators: [{ Id: ACCOUNT, Name: "security" }] };

const spec = pipe(
  {},
  createSpecs,
  find(eq(get("type"), "OrganizationDelegatedAdmin"))
);

const client = spec.Client({ spec, config });

// Gives the answers one after the other, without any request to AWS
const mockAws = ({ t, answers }) =>
  t.mock.method(
    NodeHttpHandler.prototype,
    "handle",
    pipe(
      () => answers.shift(),
      ({ statusCode = 200, ...body }) => ({
        response: { statusCode, headers: {}, body: JSON.stringify(body) },
      })
    )
  );

const toAction = pipe(get(["headers", "x-amz-target"]), split("."), last);

const getRequests = pipe(
  get("mock.calls"),
  pluck("arguments.0"),
  map(({ headers, body }) => [toAction({ headers }), JSON.parse(body)])
);

const LIST = [
  "ListDelegatedAdministrators",
  { ServicePrincipal: "cloudtrail.amazonaws.com" },
];

const list = () => client.getList({ lives, config });

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const findName = (live) => client.findName({ lives, config })(live);

const toPayload = () =>
  client.configDefault({
    properties: {},
    dependencies: { accountAdmin: { live: { Id: ACCOUNT } } },
    config,
  });

const register = ({ payload }) =>
  client.create({ name: "security", payload, lives });

const deregister = () =>
  client.destroy({
    name: "security",
    live: { adminAccountId: ACCOUNT },
    lives,
    config,
  });

const compare = ({ payload, listed: [live] }) =>
  spec.compare({ ...spec, target: payload, live });

const requestsOf = pipe(get("handle"), getRequests);

describe("CloudTrail::OrganizationDelegatedAdmin", () => {
  it("lists the administrators with Organizations", (t) =>
    pipe(
      { t, answers: [ADMINS] },
      assign({ handle: mockAws }),
      assign({ listed: list }),
      all({
        listed: get("listed"),
        names: pipe(get("listed"), map(findName)),
        requests: requestsOf,
      }),
      assertEqual({
        listed: [{ adminAccountId: ACCOUNT }],
        names: ["security"],
        requests: [LIST],
      })
    ));

  it("lists nothing outside of the management account", (t) =>
    pipe(
      { t, answers: [{ statusCode: 400, __type: "AccessDeniedException" }] },
      mockAws,
      list,
      assertEqual([])
    ));

  it("does not hide the other errors", (t) =>
    pipe(
      { t, answers: [{ statusCode: 400, __type: "InvalidInputException" }] },
      mockAws,
      () => assert.rejects(list, { name: "InvalidInputException" })
    ));

  it("registers an administrator, and has nothing to change then", (t) =>
    pipe(
      { t, answers: [{}, ADMINS, ADMINS] },
      assign({ handle: mockAws, payload: toPayload }),
      tap(register),
      assign({ listed: list }),
      all({
        hasDataDiff: pipe(compare, get("hasDataDiff")),
        requests: requestsOf,
      }),
      assertEqual({
        hasDataDiff: false,
        requests: [
          ["RegisterOrganizationDelegatedAdmin", { MemberAccountId: ACCOUNT }],
          LIST,
          LIST,
        ],
      })
    ));

  it("deregisters an administrator", (t) =>
    pipe(
      { t, answers: [{}, {}] },
      assign({ handle: mockAws }),
      tap(deregister),
      requestsOf,
      assertEqual([
        [
          "DeregisterOrganizationDelegatedAdmin",
          { DelegatedAdminAccountId: ACCOUNT },
        ],
        LIST,
      ])
    ));
});
