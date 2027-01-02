import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { describe, it } from "node:test";
import tls from "node:tls";
import { assign, noop, pipe, tap } from "riocuru";
import { IAMOpenIDConnectProvider } from "../IAM/IAMOpenIDConnectProvider.js";
import { createCost } from "../AwsCost.js";

const { create } = IAMOpenIDConnectProvider({
  cost: createCost(),
  compare: noop,
});

const payload = { Url: "https://oidc.example.com" };

const timeout = new Error("connect ETIMEDOUT");

const getPeerCertificate = () => ({
  fingerprint: "12:34",
  issuerCertificate: { fingerprint: "AB:CD" },
});

// A connection to a server
const createStream = ({ t }) =>
  Object.create(new EventEmitter(), {
    getPeerCertificate: { value: getPeerCertificate },
    destroy: { value: t.mock.fn() },
  });

// Emits the event once the provider listens
const mockConnect = pipe(
  assign({ stream: createStream }),
  tap(({ t, stream }) => t.mock.method(tls, "connect", () => stream)),
  tap(({ stream, event }) => setImmediate(() => stream.emit(...event)))
);

const assertCreatePayload = () =>
  pipe(payload, create.filterPayload, (result) =>
    assert.deepEqual(result, { ...payload, ThumbprintList: ["abcd"] })
  );

const assertRejected = () =>
  assert.rejects(() => create.filterPayload(payload), timeout);

describe("OpenIDConnectProvider thumbprint", () => {
  it("is the one of the last certificate, and the connection is closed", (t) =>
    pipe(
      { t, event: ["secureConnect"] },
      mockConnect,
      tap(assertCreatePayload),
      ({ stream }) => assert.equal(stream.destroy.mock.callCount(), 1)
    ));

  it("rejects when the server does not answer", (t) =>
    pipe({ t, event: ["error", timeout] }, mockConnect, assertRejected));
});
