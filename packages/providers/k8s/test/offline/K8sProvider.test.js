import assert from "node:assert";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import {
  all,
  assign,
  callProp,
  eq,
  find,
  get,
  identity,
  map,
  pick,
  pipe,
  set,
  tap,
} from "riocuru";
import { fnSpecs, K8sProvider } from "../../K8sProvider.js";

// These tests need no cluster.
const deployment = {
  metadata: { name: "web", labels: { app: "web" } },
  spec: {
    replicas: 1,
    template: { spec: { containers: [{ name: "web", image: "nginx:1" }] } },
  },
};
const service = { metadata: { name: "web" }, spec: { ports: [{ port: 80 }] } };
const secret = { metadata: { name: "web" }, data: { key: "dmFsdWU=" } };

const setContainer = (container) =>
  set("spec.template.spec.containers", [{ name: "web", ...container }]);

const compareWith = ({ compare, propertiesDefault, live, target }) =>
  pipe(
    {
      live,
      target,
      propertiesDefault,
      lives: {},
      config: {},
      programOptions: {},
      targetResources: [],
    },
    compare,
    get("hasDiff")
  );

const compareType = ({ type, live, target }) =>
  pipe(
    fnSpecs(),
    find(eq(get("type"), type)),
    pick(["compare", "propertiesDefault"]),
    assign({ live: () => live, target: () => target }),
    compareWith
  );

// What kubernetes 1.37 adds to a container
const live = pipe(
  deployment,
  setContainer({
    image: "nginx:1",
    imagePullPolicy: "IfNotPresent",
    resources: {},
    terminationMessagePath: "/dev/termination-log",
    terminationMessagePolicy: "File",
  })
);

const isEqualTo = (expected) =>
  tap((actual) => {
    assert.deepEqual(actual, expected);
  });

const kubeConfig = {
  "current-context": "test",
  contexts: [{ name: "test", context: { cluster: "test", user: "me" } }],
  clusters: [{ name: "test", cluster: { server: "https://localhost" } }],
  users: [{ name: "me", user: { token: "my-token" } }],
};

const createProvider = ({ kubeConfigFile }) =>
  K8sProvider({
    config: () => ({ kubeConfigFile }),
    createResources: () => [],
  });

const assertNotStarted = (provider) =>
  assert.throws(() => provider.config.kubeConfig(), /provider not started/);

describe("K8s compare", function () {
  it(
    "a deployed resource has no difference",
    pipe(
      () => [
        { type: "Deployment", live, target: deployment },
        { type: "Service", live: service, target: service },
        { type: "Secret", live: secret, target: secret },
      ],
      map(compareType),
      isEqualTo([false, false, false])
    )
  );
  it(
    "a new image is a difference",
    pipe(
      () => deployment,
      all({
        type: "Deployment",
        live,
        target: setContainer({ image: "nginx:2" }),
      }),
      compareType,
      isEqualTo(true)
    )
  );
});

describe("K8s start", function () {
  it(
    "the config has the kube config and the token once started",
    pipe(
      () => path.join(os.tmpdir(), "k8s-start-"),
      mkdtemp,
      all({
        directory: identity,
        kubeConfigFile: (directory) => path.join(directory, "config"),
      }),
      tap(({ kubeConfigFile }) =>
        writeFile(kubeConfigFile, JSON.stringify(kubeConfig))
      ),
      tap(
        pipe(
          createProvider,
          tap(assertNotStarted),
          tap(callProp("start", { onStateChange: identity })),
          get("config"),
          all({
            context: ({ kubeConfig }) => kubeConfig()["current-context"],
            token: ({ accessToken }) => accessToken(),
          }),
          isEqualTo({ context: "test", token: "my-token" })
        )
      ),
      ({ directory }) => rm(directory, { recursive: true })
    )
  );
});
