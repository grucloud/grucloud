import { setTimeout } from "node:timers/promises";
import { and, eq, get, switchCase, tryCatch, unless } from "riocuru";
import createLogger from "../logger.js";
const logger = createLogger({ prefix: "websocket" });

const disconnected = { close: () => undefined, send: () => undefined };

// The time for the last message to leave
const DELIVERY_TIME = 1000;

// Resolves at once when there is no WebSocket.
export const waitForDelivery = unless(eq(disconnected), () =>
  setTimeout(DELIVERY_TIME)
);

const connect = ({ wsUrl, wsRoom }) =>
  new Promise(function (resolve, reject) {
    const ws = new WebSocket(wsUrl);
    ws.addEventListener("error", (event) => {
      logger.error(event.error);
      reject(event.error);
    });
    const onClose = () => reject(new Error("WebSocket closed before joining"));
    ws.addEventListener("close", onClose);
    ws.addEventListener(
      "open",
      () => {
        ws.removeEventListener("close", onClose);
        ws.send(
          JSON.stringify({
            origin: "grucloud-container",
            command: "join",
            options: { room: wsRoom },
          })
        );
        resolve(ws);
      },
      { once: true }
    );
  });

export const connectToWebSocketServer = switchCase(
  and(get("wsUrl"), get("wsRoom")),
  tryCatch(connect, () => disconnected),
  () => disconnected
);
