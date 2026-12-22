import { and, pipe, switchCase, tryCatch } from "riocuru";
import WebSocket from "ws";
import createLogger from "../logger.js";
const logger = createLogger({ prefix: "websocket" });

const websockerMock = { close: () => undefined, send: () => undefined };

export const connectToWebSocketServer = ({ wsUrl, wsRoom }) =>
  pipe(
    switchCase(
      and(
        () => wsUrl,
        () => wsRoom
      ),
      pipe(
        () => new WebSocket(wsUrl),
        tryCatch(
          (ws) =>
            new Promise((resolve, reject) => {
              ws.on("open", () => {
                logger.debug("ws open");
                ws.send(
                  JSON.stringify({
                    origin: "grucloud-container",
                    command: "join",
                    options: { room: wsRoom },
                  })
                );
                resolve(ws);
              });
              ws.on("close", () => {
                logger.debug("ws closed");
                ws.close();
                reject();
              });
              ws.on("error", (error) => {
                logger.error(error);
                reject(error);
              });
            }),
          (error) => websockerMock
        )
      ),
      () => websockerMock
    )
  )();
