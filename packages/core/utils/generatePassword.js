import assert from "node:assert/strict";
import crypto from "node:crypto";
import {
  and,
  callProp,
  get,
  gte,
  identity,
  isObject,
  pipe,
  unless,
} from "riocuru";

export const minPasswordLength = 8;
const alphabet =
  "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!#$%&*+-_";
const randomCharacter = () => alphabet[crypto.randomInt(alphabet.length)];

export const generatePassword = (options = {}) =>
  pipe(
    options,
    unless(isObject, () =>
      assert.fail(new TypeError("Expected password options"))
    ),
    get("length", 10),
    unless(and(Number.isSafeInteger, gte(identity, minPasswordLength)), () =>
      assert.fail(
        new RangeError(
          `Password length must be an integer of at least ${minPasswordLength}`
        )
      )
    ),
    (length) => Array.from({ length }, randomCharacter),
    callProp("join", "")
  );
