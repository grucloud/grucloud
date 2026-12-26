import {
  all,
  assign,
  callProp,
  defaultsDeep,
  filterOut,
  find,
  get,
  isEmpty,
  isString,
  map,
  omit,
  pick,
  pipe,
  switchCase,
  tap,
  when,
} from "riocuru";
import { createHttpClient, createNodeFetch } from "@grucloud/http-client";
import { containersSpec, execSpec, imagesSpec, systemSpec } from "./specs.js";

const configDefault = {
  baseURL: "http://localhost/v1.41",
  socketPath: "/var/run/docker.sock",
  timeout: 10 * 60e3,
};

// The answer with a single line is already parsed.
const toLines = switchCase(
  isString,
  pipe(callProp("split", "\n"), filterOut(isEmpty), map(JSON.parse)),
  (line) => [line]
);

const failOnError = tap(
  pipe(
    toLines,
    find(get("error")),
    when(Boolean, ({ error }) => Promise.reject(new Error(error)))
  )
);

// An operation sends the request of its spec, and gives the data of the answer.
const createOperation =
  (client) =>
  ({ url, isProgress, ...config }) =>
    pipe(
      all({ url, data: get("body") }),
      ({ url, data }) => client.request(url, { ...config, data }),
      get("data"),
      when(() => isProgress, failOnError)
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
    exec: createOperations(execSpec),
    image: createOperations(imagesSpec),
    system: createOperations(systemSpec),
  })
);
