import { pipe, tryCatch } from "riocuru";
import { MockServer } from "./MockServer.js";
import Logger from "./logger.js";
const logger = Logger({ prefix: "MockServer" });
import Config from "./config.js";
const config = Config();

const mockServer = MockServer(config);
tryCatch(
  pipe(
    () => mockServer.start(),
    () => {
      logger.info(`Mock server started on port ${config.port}`);
    }
  ),
  (error) => {
    console.log(error);
  }
)();
