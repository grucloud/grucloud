import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { callProp, get, pick, pipe, tap } from "riocuru";
import CoreProvider from "../../CoreProvider.js";

const ROLE = { name: "linked", id: "role-1" };

// Waits for a read only role.
// The role is listed when roles has it, or once createReadOnly is called.
const waitForRole = ({ roles = [], hasCreate = true }) =>
  pipe(
    { calls: [], roles },
    tap(({ calls }) =>
      pipe(
        {
          name: "test",
          displayName: () => "Test",
          type: "test",
          makeConfig: () => ({ zone: "eu-1" }),
          fnSpecs: () => [
            {
              type: "Role",
              group: "Compute",
              Client: ({ spec }) => ({
                spec,
                findName: () => get("name"),
                findId: () => get("id"),
                getList: () => roles,
                getByName: () => undefined,
                retryConfigs: { isUp: { retryDelay: 1, retryCount: 1 } },
                ...(hasCreate && {
                  createReadOnly: tap((params) => {
                    calls.push(params);
                    roles.push(ROLE);
                  }),
                }),
              }),
            },
          ],
          createResources: [
            () => [
              {
                type: "Role",
                group: "Compute",
                name: "linked",
                readOnly: true,
                properties: ({ config }) => ({ path: `/${config.zone}/` }),
              },
            ],
          ],
        },
        CoreProvider,
        tap(callProp("start", {})),
        (provider) =>
          pipe(
            provider,
            pick(["lives"]),
            provider.resources().Compute.Role.linked.waitForResourceUp
          )
      )
    ),
    get("calls")
  );

const isEqualTo = (expected) => (actual) => assert.deepEqual(actual, expected);

describe("waitForResourceUp", () => {
  it("creates the read only resource that only gc can create", () =>
    pipe(
      { roles: [] },
      waitForRole,
      isEqualTo([{ name: "linked", properties: { path: "/eu-1/" } }])
    ));

  it("only waits when the type has no createReadOnly", () =>
    pipe({ roles: [ROLE], hasCreate: false }, waitForRole, isEqualTo([])));
});
