import { pipe } from "riocuru";
import { MockServer } from "./MockServer.js";
import Config from "./config.js";
const config = Config();

const mockServer = MockServer(config);

export const globalSetup = pipe(
  () => mockServer.start(),
  () =>
    fetch(`http://localhost:${config.port}/ip`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: "toto" }),
    })
);

export const globalTeardown = () => mockServer.stop();
