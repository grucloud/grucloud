import assert from "node:assert/strict";
import crypto from "node:crypto";
import { and, callProp, get, isObject, pipe, unless, lte } from "riocuru";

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
    unless(and(Number.isSafeInteger, lte(minPasswordLength)), () =>
      assert.fail(
        new RangeError(
          `Password length must be an integer of at least ${minPasswordLength}`
        )
      )
    ),
    (length) => Array.from({ length }, randomCharacter),
    callProp("join", "")
  );
