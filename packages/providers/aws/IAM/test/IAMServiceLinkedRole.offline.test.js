import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { get, isFunction, pipe, tap } from "riocuru";
import { IAMRole } from "../IAMRole.js";
import { createServiceLinkedRole } from "../IAMServiceLinkedRole.js";

// Resolves to the parameters of the calls to createServiceLinkedRole
const createRole = (properties) =>
  pipe(
    { calls: [] },
    tap(({ calls }) =>
      pipe(
        { properties },
        createServiceLinkedRole({
          endpoint: () => ({
            createServiceLinkedRole: tap((params) => {
              calls.push(params);
            }),
          }),
        })
      )
    ),
    get("calls")
  );

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

describe("IAM service-linked role", () => {
  it("is created by the client of the roles", () =>
    pipe(
      { spec: {}, config: { region: "us-east-1" } },
      IAMRole,
      get("createReadOnly"),
      isFunction,
      assertEqual(true)
    ));

  // Lex needs the role before the bot: AWS does not create it with the bot
  it("creates a role which has a suffix", () =>
    pipe(
      {
        RoleName: "AWSServiceRoleForLexV2Bots_Z80NG3D6K5",
        Path: "/aws-service-role/lexv2.amazonaws.com/",
      },
      createRole,
      assertEqual([
        {
          AWSServiceName: "lexv2.amazonaws.com",
          CustomSuffix: "Z80NG3D6K5",
        },
      ])
    ));

  it("leaves the roles without a suffix to AWS", () =>
    pipe(
      {
        RoleName: "AWSServiceRoleForConfig",
        Path: "/aws-service-role/config.amazonaws.com/",
      },
      createRole,
      assertEqual([])
    ));

  it("does not create the other read only roles", () =>
    pipe({ RoleName: "my_role", Path: "/" }, createRole, assertEqual([])));

  it("does not create a role without a path", () =>
    pipe({ RoleName: "my_role" }, createRole, assertEqual([])));
});
