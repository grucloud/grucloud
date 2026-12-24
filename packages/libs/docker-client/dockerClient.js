import { Agent } from "undici";
import { all, assign, defaultsDeep, get, map, omit, pipe } from "riocuru";
import { createHttpClient } from "@grucloud/http-client";
import { containersSpec, imagesSpec } from "./specs.js";

const configDefault = {
  baseURL: "http://localhost/v1.41",
  socketPath: "/var/run/docker.sock",
  timeout: 10 * 60e3,
};

// Only `timeout` limits a request: undici would stop after 5 minutes, too early to wait for a container.
const createDispatcher = ({ socketPath }) =>
  new Agent({
    headersTimeout: 0,
    bodyTimeout: 0,
    connect: { ...(socketPath && { socketPath }) },
  });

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
  assign({ dispatcher: createDispatcher }),
  omit(["socketPath"]),
  createHttpClient,
  all({
    container: createOperations(containersSpec),
    image: createOperations(imagesSpec),
  })
);
