import assert from "node:assert/strict";
import { it } from "node:test";
import { callProp, pipe, tap } from "riocuru";
import { connectToWebSocketServer, waitForDelivery } from "../../websocket.js";

const equal = (expected) => (actual) => assert.equal(actual, expected);

const checkFallback = pipe(
  connectToWebSocketServer,
  tap(callProp("send", "logs")),
  callProp("close"),
  equal(undefined)
);

it("allows commands without WebSocket settings", () => checkFallback({}));
it("allows commands when the WebSocket URL is invalid", () =>
  checkFallback({ wsUrl: "invalid", wsRoom: "test" }));

it("does not wait without a WebSocket", () =>
  pipe(
    {},
    connectToWebSocketServer,
    waitForDelivery,
    callProp("close"),
    equal(undefined)
  ));
