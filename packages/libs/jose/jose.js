import assert from "node:assert";
import { createPrivateKey, sign } from "node:crypto";
import { and, get, isObject, not, pipe, prepend, tap, tryCatch } from "riocuru";

const ALGORITHM = "RS256";
const MIN_KEY_SIZE = 2048;

const toBase64Url = (data) => Buffer.from(data).toString("base64url");
const fromBase64Url = (text) => Buffer.from(text, "base64url").toString();

const encode = pipe(JSON.stringify, toBase64Url);

const HEADER = encode({ alg: ALGORITHM });

const toRsaKey = pipe(
  createPrivateKey,
  tap(({ asymmetricKeyType, asymmetricKeyDetails: { modulusLength } }) => {
    assert.equal(asymmetricKeyType, "rsa", `${ALGORITHM} needs an RSA key`);
    assert(
      modulusLength >= MIN_KEY_SIZE,
      `${ALGORITHM} needs a key of ${MIN_KEY_SIZE} bits or more`
    );
  })
);

const signText = (privateKey) => (text) =>
  sign("sha256", text, toRsaKey(privateKey));

const addSignature = (privateKey) => (text) =>
  pipe(text, signText(privateKey), toBase64Url, prepend(`${text}.`));

// signJwt({ privateKey })(claims) => the token, signed with RS256
// The private key is an RSA one, in the PEM format.
export const signJwt = ({ privateKey }) =>
  pipe(encode, prepend(`${HEADER}.`), addSignature(privateKey));

const matchToken = (token) => /^[\w-]+\.([\w-]+)\.[\w-]*$/.exec(token);

// The cause is left out of the error: it could show a part of the token.
const readClaims = tryCatch(
  pipe(matchToken, get("1"), fromBase64Url, JSON.parse),
  () => undefined
);

const areClaims = and(isObject, not(Array.isArray));

// decodeJwt(token) => the claims, without checking the signature
export const decodeJwt = pipe(
  readClaims,
  tap((claims) => {
    assert(areClaims(claims), "not a JSON Web Token");
  })
);
