import { MockServer } from "./MockServer.js";
import Logger from "./logger.js";
const logger = Logger({ prefix: "MockServer" });
import Config from "./config.js";
const config = Config();

const mockServer = MockServer(config);
mockServer
  .start()
  .then(() => {
    logger.info(`Mock server started on port ${config.port}`);
  })
  .catch((error) => {
    console.log(error);
  });
