import { after, before, describe, it } from "node:test";
import assert from "node:assert/strict";
import { access, mkdtemp, rm } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import { text } from "node:stream/consumers";
import {
  all,
  assign,
  get,
  isEmpty,
  pipe,
  switchCase,
  tap,
  tryCatch,
} from "riocuru";
import { DockerClient } from "../dockerClient.js";

const DOCKER_SOCKET = "/var/run/docker.sock";

const answers = new Map([
  ["POST /v1.41/images/create?fromImage=hello-world:latest", [200, "{}\n{}"]],
  ["POST /v1.41/containers/create?name=test", [201, '{"Id":"1"}']],
  ["GET /v1.41/containers/1/json?", [200, '{"State":{"Status":"created"}}']],
  ["POST /v1.41/containers/test/start", [204]],
  ["POST /v1.41/containers/test/wait", [200, '{"StatusCode":0}']],
  ["GET /v1.41/containers/test/logs?stdout=1", [200, "Hello from Docker!"]],
  ["GET /v1.41/containers/json?all=1", [200, '[{"Names":["/test"]}]']],
  ["DELETE /v1.41/containers/test", [204]],
  ["GET /v1.41/containers/json?", [200, "[]"]],
]);

const NOT_FOUND = [404, '{"message":"No such container"}'];

const addTo = (requests) => (line) => requests.push(line);

const answerOf = pipe(
  ({ method, url }) => `${method} ${url}`,
  (line) => answers.get(line) ?? NOT_FOUND
);

// Answers as Docker does, and keeps the requests
const createDocker = (requests) =>
  createServer((...[request, response]) =>
    pipe(
      request,
      tap(
        pipe(
          all({ method: get("method"), url: get("url"), body: text }),
          ({ method, url, body }) => `${method} ${url} ${body}`.trim(),
          addTo(requests)
        )
      ),
      answerOf,
      ([status, body]) => response.writeHead(status).end(body)
    )
  );

const listen = ({ server, address }) =>
  new Promise((resolve) => server.listen(address, resolve));

const close = (server) => {
  server.closeAllConnections();
  server.close();
};

const isDockerRunning = tryCatch(
  pipe(access, () => true),
  () => false
);

// From the pull of the image to the end of the container
const runContainer = ({ docker, name }) =>
  pipe(
    { name },
    tap(() => docker.image.pull({ image: "hello-world:latest" })),
    assign({
      created: () =>
        docker.container.create({ name, body: { Image: "hello-world" } }),
    }),
    assign({
      detail: ({ created }) => docker.container.get({ id: created.Id }),
    }),
    tap(docker.container.start),
    assign({ waited: docker.container.wait }),
    assign({
      log: pipe(
        () => ({ name, options: { stdout: 1 } }),
        docker.container.log,
        text
      ),
      list: () => docker.container.list({ all: 1 }),
    }),
    tap(docker.container.delete)
  );

const checkContainer = ({ detail, waited, log, list }) => {
  assert.equal(detail.State.Status, "created");
  assert.equal(waited.StatusCode, 0);
  assert.match(log, /Hello from Docker!/);
  assert(!isEmpty(list));
};

describe("DockerClient", function () {
  const requests = [];
  const server = createDocker(requests);
  const state = {};

  const socketPath = () => path.join(state.directory, "docker.sock");

  before(
    pipe(
      () => path.join(tmpdir(), "docker-"),
      mkdtemp,
      (directory) => {
        state.directory = directory;
      },
      all({ server: () => server, address: socketPath }),
      listen
    )
  );

  after(
    pipe(
      () => server,
      close,
      () => rm(state.directory, { recursive: true })
    )
  );

  it(
    "runs a container through a unix socket",
    pipe(
      all({ socketPath }),
      DockerClient,
      (docker) => ({ docker, name: "test" }),
      runContainer,
      checkContainer,
      () => {
        assert.deepEqual(requests, [
          "POST /v1.41/images/create?fromImage=hello-world:latest",
          'POST /v1.41/containers/create?name=test {"Image":"hello-world"}',
          "GET /v1.41/containers/1/json?",
          "POST /v1.41/containers/test/start",
          "POST /v1.41/containers/test/wait",
          "GET /v1.41/containers/test/logs?stdout=1",
          "GET /v1.41/containers/json?all=1",
          "DELETE /v1.41/containers/test",
        ]);
      }
    )
  );

  it("fails with the answer of Docker", () =>
    assert.rejects(
      () =>
        DockerClient({ socketPath: socketPath() }).container.log({
          name: "missing",
        }),
      pipe(
        tap(({ response }) => {
          assert.equal(response.status, 404);
          assert.equal(response.data.message, "No such container");
        }),
        () => true
      )
    ));

  it("fails without Docker", () =>
    assert.rejects(
      () => DockerClient({ socketPath: "/missing.sock" }).container.list(),
      { code: "ENOENT", message: /missing\.sock/ }
    ));

  it(
    "connects through HTTP",
    pipe(
      () => [],
      createDocker,
      tap(pipe((server) => ({ server, address: 0 }), listen)),
      tap(
        pipe(
          (server) => ({
            baseURL: `http://localhost:${server.address().port}/v1.41`,
            socketPath: false,
          }),
          DockerClient,
          ({ container }) => container.list(),
          (list) => {
            assert.deepEqual(list, []);
          }
        )
      ),
      close
    )
  );

  it("runs a container with the real Docker", (t) =>
    pipe(
      DOCKER_SOCKET,
      isDockerRunning,
      switchCase(
        Boolean,
        pipe(
          all({
            docker: pipe(() => ({}), DockerClient),
            name: () => `test-${Date.now()}`,
          }),
          runContainer,
          checkContainer
        ),
        () => {
          t.skip("Docker is not running");
        }
      )
    ));
});
