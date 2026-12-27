import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { get, pipe, tap } from "riocuru";
import { createIAM } from "../IAMCommon.js";

const config = {
  region: "eu-west-2",
  credentials: { accessKeyId: "key", secretAccessKey: "secret" },
};

const ROLE = `<GetRoleResponse><GetRoleResult><Role>
<RoleName>my-role</RoleName>
<CreateDate>2026-01-02T03:04:05Z</CreateDate>
<MaxSessionDuration>3600</MaxSessionDuration>
<MaxSigninSessionDuration>3600</MaxSigninSessionDuration>
<SourceRoleTemplate><TemplateArn>arn</TemplateArn></SourceRoleTemplate>
<Tags><member><Key>a</Key><Value>b</Value></member></Tags>
</Role></GetRoleResult></GetRoleResponse>`;

const failure = (code) =>
  `<ErrorResponse><Error><Code>${code}</Code><Message>reason</Message></Error></ErrorResponse>`;

// The client keeps the fetch of its creation: the mock comes first.
const getRole = ({ t, status, body }) =>
  pipe(
    config,
    tap(() =>
      t.mock.method(globalThis, "fetch", () => new Response(body, { status }))
    ),
    createIAM,
    (createClient) => createClient().getRole({ RoleName: "my-role" })
  );

const equalTo = (expected) => (actual) => assert.deepEqual(actual, expected);

describe("the client of IAM", () => {
  it("only gives the fields of the previous client", (t) =>
    pipe(
      { t, status: 200, body: ROLE },
      getRole,
      equalTo({
        Role: {
          RoleName: "my-role",
          CreateDate: new Date("2026-01-02T03:04:05Z"),
          MaxSessionDuration: 3600,
          Tags: [{ Key: "a", Value: "b" }],
        },
      })
    ));

  it("names the errors with the codes of AWS", (t) =>
    assert.rejects(getRole({ t, status: 404, body: failure("NoSuchEntity") }), {
      name: "NoSuchEntity",
      message: "reason",
    }));

  it("keeps the name of the other errors", (t) =>
    assert.rejects(getRole({ t, status: 403, body: failure("AccessDenied") }), {
      name: "AccessDenied",
    }));

  it("uses the global address of IAM", (t) =>
    pipe(
      { t, status: 200, body: ROLE },
      getRole,
      () => globalThis.fetch.mock.calls[0].arguments[0],
      get("host"),
      equalTo("iam.amazonaws.com")
    ));
});
