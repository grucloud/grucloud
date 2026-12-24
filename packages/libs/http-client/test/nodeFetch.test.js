import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import http from "node:http";
import https from "node:https";
import { tmpdir } from "node:os";
import path from "node:path";
import { text } from "node:stream/consumers";
import { after, before, describe, it } from "node:test";
import { promisify } from "node:util";
import {
  all,
  assign,
  callProp,
  forEach,
  get,
  identity,
  map,
  pipe,
  tap,
  tryCatch,
} from "riocuru";
import { createNodeFetch } from "../httpClient.js";

const run = promisify(execFile);

const listen = (server) =>
  new Promise((resolve) =>
    server.listen(0, "127.0.0.1", () => resolve(server.address().port))
  );

const close = (server) => {
  server.closeAllConnections();
  server.close();
};

const equalTo = (expected) => (actual) => assert.deepEqual(actual, expected);

const readText = callProp("text");

// Sends a request with the options of a connection: { options, url, init }
const request = ({ options, url, init }) => createNodeFetch(options)(url, init);

// A certificate signed by its own key: { cert, key }
const createCertificate = (name) => (directory) =>
  pipe(
    ["crt", "key"],
    map((extension) => path.join(directory, `${name}.${extension}`)),
    tap(([cert, key]) =>
      run("openssl", [
        ...["req", "-x509", "-newkey", "rsa:2048", "-nodes", "-days", "2"],
        ...["-subj", `/CN=${name}`, "-addext", "subjectAltName=IP:127.0.0.1"],
        ...["-out", cert, "-keyout", key],
      ])
    ),
    map((file) => readFile(file)),
    ([cert, key]) => ({ cert, key })
  );

const end = (response) => (line) => response.end(line);

// Answers with what it receives.
const echo = (...[message, response]) =>
  pipe(
    message,
    all([
      get("method"),
      get("headers.content-type", ""),
      get("headers.content-length", ""),
      text,
    ]),
    callProp("join", ","),
    end(response)
  );

// Answers with the name in the certificate of the client.
const greet = (...[{ socket }, response]) =>
  response.end(`hello ${socket.getPeerCertificate().subject?.CN}`);

const startSecureServer = pipe(
  () => path.join(tmpdir(), "node-fetch-"),
  mkdtemp,
  all({
    directory: identity,
    server: createCertificate("server"),
    client: createCertificate("client"),
  }),
  assign({
    https: ({ server }) =>
      https.createServer(
        { ...server, requestCert: true, rejectUnauthorized: false },
        greet
      ),
  }),
  assign({ port: pipe(get("https"), listen) }),
  assign({ url: ({ port }) => `https://127.0.0.1:${port}` })
);

describe("createNodeFetch, the certificates", function () {
  const state = {};

  before(
    pipe(startSecureServer, (secure) => {
      state.secure = secure;
    })
  );

  after(
    pipe(
      () => close(state.secure.https),
      () => rm(state.secure.directory, { recursive: true })
    )
  );

  it(
    "accepts a server signed by the given authority",
    pipe(
      () => ({
        url: state.secure.url,
        options: { ca: state.secure.server.cert },
      }),
      request,
      readText,
      equalTo("hello undefined")
    )
  );

  it(
    "sends the certificate of the client",
    pipe(
      () => ({
        url: state.secure.url,
        options: { ...state.secure.client, rejectUnauthorized: false },
      }),
      request,
      readText,
      equalTo("hello client")
    )
  );

  it("refuses an unknown server", () =>
    assert.rejects(
      () => request({ url: state.secure.url }),
      pipe(
        all([get("name"), get("message"), get("cause.code")]),
        equalTo(["TypeError", "fetch failed", "DEPTH_ZERO_SELF_SIGNED_CERT"]),
        () => true
      )
    ));

  it("refuses a server signed by another authority", () =>
    assert.rejects(
      () =>
        request({
          url: state.secure.url,
          options: { ca: state.secure.client.cert },
        }),
      { message: "fetch failed" }
    ));
});

// Sends a request to a server: { answer, init, read }. The result is the one of read, or the error.
const send = pipe(
  assign({ server: ({ answer }) => http.createServer(answer) }),
  assign({ port: pipe(get("server"), listen) }),
  assign({ url: ({ port }) => `http://127.0.0.1:${port}` }),
  assign({
    result: tryCatch(
      pipe(
        all({ response: request, read: get("read", () => identity) }),
        ({ response, read }) => read(response)
      ),
      identity
    ),
  }),
  tap(pipe(get("server"), close)),
  get("result")
);

const BUFFER = Buffer.from("ab");

const startAnswer = (...[, response]) => response.write("the start");

describe("createNodeFetch, the requests", function () {
  pipe(
    [
      ["get by default", undefined, "GET,,,"],
      ["no body", { method: "POST" }, "POST,,0,"],
      [
        "a text",
        { method: "PUT", headers: { "Content-Type": "a/b" }, body: "é" },
        "PUT,a/b,2,é",
      ],
      ["a buffer", { method: "PATCH", body: BUFFER }, "PATCH,,2,ab"],
    ],
    forEach(([name, init, expected]) =>
      it(name, () =>
        pipe({ answer: echo, init, read: readText }, send, equalTo(expected))
      )
    )
  );

  it("an answer without body, and a header with several values", () =>
    pipe(
      {
        answer: (...[, response]) =>
          response.writeHead(204, { "set-cookie": ["a=1", "b=2"] }).end(),
      },
      send,
      all([
        get("status"),
        get("statusText"),
        get("body"),
        pipe(get("headers"), callProp("getSetCookie")),
      ]),
      equalTo([204, "No Content", null, ["a=1", "b=2"]])
    ));

  it("fails with the reason of the signal while it reads the answer", () =>
    pipe(
      { answer: startAnswer, read: readText },
      assign({ init: () => ({ signal: AbortSignal.timeout(50) }) }),
      send,
      get("name"),
      equalTo("TimeoutError")
    ));

  it("closes the connection when the answer is not read", () =>
    new Promise((resolve) =>
      send({
        answer: (...[message, response]) => {
          response.on("close", resolve);
          startAnswer(message, response);
        },
        read: pipe(get("body"), callProp("cancel")),
      })
    ));
});
