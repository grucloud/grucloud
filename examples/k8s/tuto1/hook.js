import assert from "node:assert";
import { execFile, spawn } from "node:child_process";
import { once } from "node:events";
import { promisify } from "node:util";
import HttpClient from "@grucloud/core/HttpClient.js";
import { retryCallOnError } from "@grucloud/core/Retry.js";
import { eq, get, pipe, tap, tryCatch } from "riocuru";

const localPort = 8081;
const url = `http://localhost:${localPort}`;

const client = HttpClient({ timeout: 5e3 });

const kubectl = (args) => promisify(execFile)("kubectl", args);

const startPortForward = ({ namespace, service, servicePort }) =>
  spawn(
    "kubectl",
    [
      "--namespace",
      namespace,
      "port-forward",
      "--pod-running-timeout=5s",
      `svc/${service}`,
      `${localPort}:${servicePort}`,
    ],
    { stdio: ["ignore", "pipe", "ignore"] }
  );

// kubectl prints "Forwarding from" once ready, or exits when it cannot connect.
const waitUntilReady = (child) =>
  Promise.race([
    once(child.stdout, "data"),
    once(child, "exit").then(() =>
      Promise.reject(new Error("kubectl port-forward stopped"))
    ),
  ]);

const stop = (child) => tap(() => child.kill());

// Each check has its own port-forward, which stops with it: kubectl does not
// reconnect when its pod goes away, for instance during an update.
const getThroughPortForward = pipe(startPortForward, (child) =>
  pipe(
    child,
    tryCatch(
      pipe(waitUntilReady, () => client.request(url), stop(child)),
      pipe(stop(child), (error) => Promise.reject(error))
    )
  )
);

const checkWebServer = (params) =>
  retryCallOnError({
    name: `get ${url}`,
    fn: () => getThroughPortForward(params),
    shouldRetryOnException: () => true,
    isExpectedResult: eq(get("status"), 200),
    config: { retryCount: 10, retryDelay: 2e3 },
  });

const hook = ({ provider }) => ({
  onDeployed: {
    init: () => {
      const { namespace, deployment, service } = provider.config;
      const target = provider.resources().Service[
        `${namespace}::${service.name}`
      ];
      assert(target);
      return {
        namespace,
        deployment: deployment.name,
        service: service.name,
        servicePort: get("spec.ports[0].port")(target.properties({})),
      };
    },
    actions: [
      {
        name: "wait for the deployment",
        command: ({ namespace, deployment }) =>
          kubectl([
            "--namespace",
            namespace,
            "rollout",
            "status",
            `deployment/${deployment}`,
            "--timeout=120s",
          ]),
      },
      {
        name: `check web server at ${url}`,
        command: checkWebServer,
      },
    ],
  },
  onDestroyed: {
    init: () => {},
  },
});

export { hook as default, hook as "module.exports" };
