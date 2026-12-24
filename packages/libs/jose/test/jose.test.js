import assert from "node:assert/strict";
import { createPublicKey, generateKeyPair, verify } from "node:crypto";
import { describe, it } from "node:test";
import { promisify } from "node:util";
import { callProp, forEach, get, map, pipe, tap } from "riocuru";
import { decodeJwt, signJwt } from "../jose.js";

const generate = promisify(generateKeyPair);

const generatePair = ({ type, ...options }) => generate(type, options);

const createKey = pipe(
  generatePair,
  get("privateKey"),
  callProp("export", { type: "pkcs8", format: "pem" })
);

const claims = { iss: "me@example.com", iat: 1, name: "é🚀" };

const checkEqual = (expected) => (actual) => {
  assert.deepEqual(actual, expected);
};

const checkSignature = (privateKey) =>
  pipe(callProp("split", "."), ([header, payload, signature]) => {
    assert(
      verify(
        "sha256",
        `${header}.${payload}`,
        createPublicKey(privateKey),
        Buffer.from(signature, "base64url")
      )
    );
  });

const fromBase64Url = (text) => Buffer.from(text, "base64url").toString();

const decodePart = pipe(fromBase64Url, JSON.parse);

const testKey = ({ name, error, ...options }) =>
  it(name, () =>
    pipe(options, createKey, (privateKey) => {
      assert.throws(() => signJwt({ privateKey })(claims), error);
    })
  );

describe("signJwt", () => {
  it("signs with RS256", () =>
    pipe({ type: "rsa", modulusLength: 2048 }, createKey, (privateKey) =>
      pipe(
        claims,
        signJwt({ privateKey }),
        tap(checkSignature(privateKey)),
        tap(pipe(decodeJwt, checkEqual(claims))),
        callProp("split", "."),
        callProp("slice", 0, 2),
        map(decodePart),
        checkEqual([{ alg: "RS256" }, claims])
      )
    ));

  pipe(
    [
      {
        name: "a small key",
        type: "rsa",
        modulusLength: 1024,
        error: /2048 bits or more/,
      },
      {
        name: "a key of another type",
        type: "ec",
        namedCurve: "P-256",
        error: /needs an RSA key/,
      },
    ],
    forEach(testKey)
  );

  it("not a key", () => {
    assert.throws(() => signJwt({ privateKey: "key" })(claims));
  });
});

const encode = (text) => Buffer.from(text).toString("base64url");

const invalidTokens = [
  ["undefined", undefined],
  ["an opaque token", "ya29.secret"],
  ["too many parts", "e30.e30.e30.e30.e30"],
  ["not json", `e30.${encode("secret")}.e30`],
  ["not an object", `e30.${encode("[1]")}.e30`],
  ["null", `e30.${encode("null")}.e30`],
];

const testInvalid = ([name, token]) =>
  it(name, () => {
    assert.throws(() => decodeJwt(token), { message: "not a JSON Web Token" });
  });

describe("decodeJwt", () => {
  it("without a signature", () => {
    assert.deepEqual(decodeJwt(`e30.${encode('{"a":1}')}.`), { a: 1 });
  });

  pipe(invalidTokens, forEach(testInvalid));
});
