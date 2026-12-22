import assert from "node:assert/strict";
import { once } from "node:events";
import { it } from "node:test";
import { callProp, pipe, tap } from "riocuru";
import { connectToWebSocketServer } from "../src/WebSocketClient.js";

const { WS_URL: wsUrl, WS_ROOM: wsRoom } = process.env;

it("allows logging without a configured room", () =>
  pipe(
    { wsUrl },
    connectToWebSocketServer,
    tap(callProp("send", "logs")),
    callProp("close")
  ));

const message = JSON.stringify({
  origin: "docker",
  command: "logs",
  data: "my logs",
});

it(
  "joins a room and sends logs",
  { skip: ![wsUrl, wsRoom].every(Boolean), timeout: 10000 },
  () =>
    pipe(
      { wsUrl, wsRoom },
      connectToWebSocketServer,
      tap((ws) => assert.equal(ws.readyState, WebSocket.OPEN)),
      tap(callProp("send", message)),
      function (ws) {
        const closed = once(ws, "close");
        ws.close();
        return closed;
      }
    )
);
