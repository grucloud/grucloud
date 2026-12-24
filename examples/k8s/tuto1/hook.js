import assert from "node:assert";
import HttpClient from "@grucloud/core/HttpClient.js";
import { eq, first, get, or, pipe } from "riocuru";
import { retryCallOnError } from "@grucloud/core/Retry.js";
import { spawn, execFile } from "node:child_process";

const hook = ({ provider }) => {
  const localPort = 8081;

  const client = HttpClient({
    timeout: 15e3,
  });

  return {
    onDeployed: {
      init: async () => {
        const url = `http://localhost:${localPort}`;
        const resources = provider.resources();
        const serviceName = "nginx-service";
        const service = resources.Service[`myapp::${serviceName}`];
        assert(service);
        const servicePort = pipe(
          () => service.properties({}),
          get("spec.ports"),
          first,
          get("port")
        )();
        assert(servicePort);

        const portForwardArgs = [
          "--namespace",
          resources.Namespace.myapp.name,
          "port-forward",
          `svc/${serviceName}`,
          `${localPort}:${servicePort}`,
        ];

        return { portForwardArgs, url };
      },
      actions: [
        {
          name: `exec: check web server at`,
          command: async ({ portForwardArgs, url }) => {
            // start kubectl port-forward
            const child = spawn("kubectl", portForwardArgs, {
              stdio: "inherit",
            });
            child.on("error", (error) => console.error(error));

            await retryCallOnError({
              name: `get ${url}`,
              fn: () => client.request(url),
              shouldRetryOnException: ({ error }) =>
                or(
                  eq(get("code"), "ECONNREFUSED"),
                  eq(get("response.status"), 404)
                )(error),
              isExpectedResult: (result) => {
                assert(result.headers["content-type"], `text/html`);
                return [200].includes(result.status);
              },
              config: { retryCount: 20, retryDelay: 5e3 },
            });
            // Open a browser
            execFile("open", [url]);
          },
        },
      ],
    },
    onDestroyed: {
      init: () => {},
    },
  };
};

export { hook as default, hook as "module.exports" };
