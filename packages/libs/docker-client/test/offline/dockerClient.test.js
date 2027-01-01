import { after, before, describe, it } from "node:test";
import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, symlink } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import { text } from "node:stream/consumers";
import {
  takeLast,
  all,
  forEach,
  get,
  last,
  objOf,
  pipe,
  prepend,
  tap,
  join,
  startsWith,
} from "riocuru";
import { DockerClient } from "../../dockerClient.js";
import { findDocker } from "../../findDocker.js";
import { createTar } from "../../tar.js";
import { checkContainer, runContainer } from "../runContainer.js";

const answers = new Map([
  ["POST /v1.41/images/create?fromImage=hello-world:latest", [200, "{}\n{}"]],
  ["POST /v1.41/containers/create?name=test", [201, '{"Id":"1"}']],
  ["GET /v1.41/containers/1/json", [200, '{"State":{"Status":"created"}}']],
  ["POST /v1.41/containers/test/start", [204]],
  ["POST /v1.41/containers/test/wait", [200, '{"StatusCode":0}']],
  ["GET /v1.41/containers/test/logs?stdout=1", [200, "Hello from Docker!"]],
  ["GET /v1.41/containers/json?all=1", [200, '[{"Names":["/test"]}]']],
  ["DELETE /v1.41/containers/test", [204]],
  ["DELETE /v1.41/containers/test?force=1", [204]],
  [
    "POST /v1.41/build?t=my-image",
    [200, '{"stream":"Step 1"}\n{"stream":"ok"}\n'],
  ],
  [
    "POST /v1.41/build?t=broken",
    [
      200,
      '{"stream":"Step 1"}\n{"error":"The command returned a non-zero code: 1"}\n',
    ],
  ],
  [
    "POST /v1.41/images/create?fromImage=denied",
    [200, '{"error":"pull access denied"}'],
  ],
  ["GET /v1.41/images/my-image/json", [200, '{"Id":"sha256:1"}']],
  ["POST /v1.41/containers/test/exec", [201, '{"Id":"e1"}']],
  ["POST /v1.41/exec/e1/start", [200, "hello\r\n"]],
  ["GET /v1.41/info", [200, '{"MemTotal":1024}']],
  ["GET /v1.41/containers/json", [200, "[]"]],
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

const FILES = { Dockerfile: "FROM scratch\n" };

const BUILD = "POST /v1.41/build?t=my-image Dockerfile";

const assertEqual = (expected) => (actual) => assert.equal(actual, expected);

const createDirectory = (directory) => mkdir(directory, { recursive: true });

const setVariables = pipe(
  Object.entries,
  forEach(([name, value]) => {
    process.env[name] = value;
  })
);

const PREVIOUS = {
  DOCKER_HOST: process.env.DOCKER_HOST ?? "",
  HOME: process.env.HOME,
};

const findWith = pipe(
  tap(setVariables),
  findDocker,
  tap(() => setVariables(PREVIOUS))
);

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
          "GET /v1.41/containers/1/json",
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

  const createClient = pipe(all({ socketPath }), DockerClient);

  it("builds an image from an archive", () =>
    pipe(
      {},
      createClient,
      ({ image }) =>
        image.build({ options: { t: "my-image" }, body: createTar(FILES) }),
      () => requests,
      last,
      startsWith(BUILD),
      assertEqual(true)
    ));

  it("fails when the build fails, although the status is 200", () =>
    assert.rejects(
      () => createClient({}).image.build({ options: { t: "broken" } }),
      { message: "The command returned a non-zero code: 1" }
    ));

  it("fails when the pull fails, although the status is 200", () =>
    assert.rejects(() => createClient({}).image.pull({ image: "denied" }), {
      message: "pull access denied",
    }));

  it("gets an image", () =>
    pipe(
      {},
      createClient,
      ({ image }) => image.get({ name: "my-image" }),
      get("Id"),
      assertEqual("sha256:1")
    ));

  it("deletes a container which runs", () =>
    pipe(
      {},
      createClient,
      ({ container }) =>
        container.delete({ name: "test", options: { force: 1 } }),
      () => requests,
      last,
      assertEqual("DELETE /v1.41/containers/test?force=1")
    ));

  it("runs a command in a container", () =>
    pipe(
      {},
      createClient,
      ({ exec }) =>
        pipe(
          { name: "test", body: { Cmd: ["echo", "hello"], Tty: true } },
          exec.create,
          all({ id: get("Id"), body: () => ({ Tty: true }) }),
          exec.start
        ),
      tap(assertEqual("hello\r\n")),
      () => pipe(requests, takeLast(2)),
      join("\n"),
      assertEqual(
        `POST /v1.41/containers/test/exec {"Cmd":["echo","hello"],"Tty":true}
POST /v1.41/exec/e1/start {"Tty":true}`
      )
    ));

  it("finds the Docker of DOCKER_HOST", () =>
    pipe(
      {},
      socketPath,
      prepend("unix://"),
      objOf("DOCKER_HOST"),
      findWith,
      ({ system }) => system.info(),
      get("MemTotal"),
      assertEqual(1024)
    ));

  it("finds no Docker when the one of DOCKER_HOST does not answer", () =>
    pipe(
      { DOCKER_HOST: "unix:///missing.sock" },
      findWith,
      assertEqual(undefined)
    ));

  // Or the one of the computer, which comes first on Linux
  it("finds the Docker of colima", () =>
    pipe(
      {},
      () => path.join(state.directory, ".colima/default"),
      tap(createDirectory),
      (directory) => symlink(socketPath(), path.join(directory, "docker.sock")),
      () => ({ DOCKER_HOST: "", HOME: state.directory }),
      findWith,
      Boolean,
      assertEqual(true)
    ));
});
