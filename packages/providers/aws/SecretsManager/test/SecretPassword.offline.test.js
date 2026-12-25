import assert from "node:assert/strict";
import { it } from "node:test";
import { identity } from "riocuru";
import { SecretsManagerSecret } from "../SecretsManagerSecret.js";

it("emits password length options with a minimum of eight", function () {
  const filter = SecretsManagerSecret({ compare: identity }).filterLive({});
  const { SecretString } = filter({
    SecretString: { password: "short", SecretString: "abcdefghijkl" },
  });
  assert.equal(SecretString.password(), "generatePassword({ length: 8 })");
  assert.equal(SecretString.SecretString(), "generatePassword({ length: 12 })");
});
