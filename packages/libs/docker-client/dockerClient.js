import { all, assign, defaultsDeep, get, map, omit, pick, pipe } from "riocuru";
import { createHttpClient, createNodeFetch } from "@grucloud/http-client";
import { containersSpec, imagesSpec } from "./specs.js";

const configDefault = {
  baseURL: "http://localhost/v1.41",
  socketPath: "/var/run/docker.sock",
  timeout: 10 * 60e3,
};

// An operation sends the request of its spec, and gives the data of the answer.
const createOperation =
  (client) =>
  ({ url, ...config }) =>
    pipe(
      all({ url, data: get("body") }),
      ({ url, data }) => client.request(url, { ...config, data }),
      get("data")
    );

const createOperations = (specs) => (client) =>
  pipe(specs, map(createOperation(client)));

export const DockerClient = pipe(
  defaultsDeep(configDefault),
  assign({ fetch: pipe(pick(["socketPath"]), createNodeFetch) }),
  omit(["socketPath"]),
  createHttpClient,
  all({
    container: createOperations(containersSpec),
    image: createOperations(imagesSpec),
  })
);
