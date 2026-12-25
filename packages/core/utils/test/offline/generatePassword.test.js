import assert from "node:assert/strict";
import crypto from "node:crypto";
import { it } from "node:test";
import { generatePassword } from "../../generatePassword.js";

it("generates passwords at the minimum, default and requested lengths", function () {
  assert.match(generatePassword({ length: 8 }), /^[a-zA-Z0-9!#$%&*+_-]{8}$/);
  assert.match(generatePassword({}), /^[a-zA-Z0-9!#$%&*+_-]{10}$/);
  assert.match(generatePassword(), /^[a-zA-Z0-9!#$%&*+_-]{10}$/);
  assert.match(generatePassword({ length: 32 }), /^[a-zA-Z0-9!#$%&*+_-]{32}$/);
});

it("can select every letter, digit and symbol", function (t) {
  const alphabet =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!#$%&*+-_";
  const indices = alphabet.split("").keys();
  t.mock.method(crypto, "randomInt", function (max) {
    assert.equal(max, alphabet.length);
    return indices.next().value;
  });
  assert.equal(generatePassword({ length: alphabet.length }), alphabet);
});

it("rejects short passwords and non-integer lengths", function () {
  assert.throws(() => generatePassword(32), TypeError);
  assert.throws(() => generatePassword({ length: 1 }), RangeError);
  assert.throws(() => generatePassword({ length: 7 }), RangeError);
  assert.throws(() => generatePassword({ length: 8.5 }), RangeError);
  assert.throws(() => generatePassword({ length: "10" }), RangeError);
});
