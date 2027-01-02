import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { eq, forEach, get, pipe } from "riocuru";
import { hideSecrets } from "../../secrets.js";

const environmentVariables = [
  { path: "Password", suffix: "PASSWORD" },
  { path: "Settings.Secret", suffix: "SECRET" },
  { path: "Users[].Password", suffix: "USERS", array: true },
];

const live = {
  Name: "db",
  Password: "one",
  Settings: { Port: 1, Secret: "two" },
  Users: [{ Name: "a", Password: "three" }, { Name: "b" }],
};

const PARAMETERS = [
  { Type: "String", expected: "v" },
  { Type: "SecureString", expected: "********" },
];

const hideParameter = hideSecrets({
  environmentVariables: [
    { path: "Value", isSecret: eq(get("Type"), "SecureString") },
  ],
});

const TARGET = { ...live, Password: "new", Users: [{ Password: "three" }] };

describe("hideSecrets", () => {
  it("hides the secrets, in the objects and the arrays too", () => {
    assert.deepEqual(hideSecrets({ environmentVariables })(live), {
      Name: "db",
      Password: "********",
      Settings: { Port: 1, Secret: "********" },
      Users: [{ Name: "a", Password: "********" }, { Name: "b" }],
    });
  });

  it("does not change the properties", () => {
    hideSecrets({ environmentVariables })(live);
    assert.equal(live.Password, "one");
    assert.equal(live.Users[0].Password, "three");
  });

  it("tells which secrets change", () => {
    assert.deepEqual(
      hideSecrets({ environmentVariables, from: live })(TARGET),
      {
        Name: "db",
        Password: "******** (changed)",
        Settings: { Port: 1, Secret: "********" },
        Users: [{ Password: "********" }],
      }
    );
  });

  it("hides the secrets of an array without [] in the path", () => {
    assert.deepEqual(
      hideSecrets({ environmentVariables: [{ path: "Users.Login.Password" }] })(
        { Users: [{ Name: "a", Login: { Password: "secret" } }] }
      ),
      { Users: [{ Name: "a", Login: { Password: "********" } }] }
    );
  });

  it("hides a whole object", () => {
    assert.deepEqual(
      hideSecrets({ environmentVariables: [{ path: "Secret" }] })({
        Secret: { user: "me", password: "secret" },
      }),
      { Secret: "********" }
    );
  });

  it("only hides what isSecret accepts", () =>
    pipe(
      PARAMETERS,
      forEach(({ Type, expected }) =>
        assert.equal(hideParameter({ Type, Value: "v" }).Value, expected)
      )
    ));

  it("leaves the resources without secrets", () => {
    assert.deepEqual(hideSecrets({})(live), live);
    assert.deepEqual(hideSecrets({ environmentVariables })({ Name: "db" }), {
      Name: "db",
    });
    assert.equal(hideSecrets({ environmentVariables })(undefined), undefined);
  });
});
