import Axios from "axios";
import { MockServer } from "./MockServer.js";
import Config from "./config.js";
const config = Config();

const mockServer = MockServer(config);

before(async function () {
  await mockServer.start();

  const axios = Axios.create({ baseURL: `http://localhost:${config.port}` });
  await axios.post("/ip", { name: "toto" });
});
after(async function () {
  await mockServer.stop();
});
