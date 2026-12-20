import Axios from "axios";
import { callProp, pipe } from "riocuru";
import { MockServer } from "./MockServer.js";
import Config from "./config.js";
const config = Config();

const mockServer = MockServer(config);

before(() =>
  pipe(
    () => mockServer.start(),
    () => ({ baseURL: `http://localhost:${config.port}` }),
    Axios.create,
    callProp("post", "/ip", { name: "toto" })
  )()
);
after(() => mockServer.stop());
