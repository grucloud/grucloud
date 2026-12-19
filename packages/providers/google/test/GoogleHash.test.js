import assert from "node:assert";
import crypto from "node:crypto";
import rubico from "rubico";
const { pipe, tap, map, assign, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { size, callProp } = rubicoX;

const sharedSecret1 = "tMlAgmatqxI9ET5qe8J7bhsXIkcKCNON";
const sharedSecretHash = "ACaaRZTpDxP1teAWT2n3BtLjlyRy";

const displayAllHashes = ({ sharedSecret }) =>
  pipe([
    crypto.getHashes,
    map((hashMethod) =>
      pipe([
        () =>
          crypto
            .createHash(hashMethod)
            .update(sharedSecret, "base64")
            .digest("base64"),
        (hash) => ({ hashMethod, hash }),
        assign({ length: pipe([get("hash"), size]) }),
      ])()
    ),
  ])();

describe("GoogleHash", function () {
  it.skip("hash", async function () {
    pipe([
      () => ({ sharedSecret: sharedSecret1 }),
      displayAllHashes,
      tap((params) => {
        assert(true);
      }),
      callProp("sort", (a, b) => (a.length > b.length ? 1 : -1)),
      map(pipe([JSON.stringify, console.log])),
    ])();
  });
});
