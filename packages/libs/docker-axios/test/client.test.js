import assert from "node:assert/strict";
import { createServer } from "node:http";
import { once } from "node:events";
import { DockerClient } from "../src/docker.js";

describe("DockerClient HTTP", () => {
  it("sends Docker requests, unwraps responses and propagates errors", async () => {
    const server = createServer(async (request, response) => {
      let body = "";
      for await (const chunk of request) body += chunk;
      if (request.url === "/containers/missing/json") response.statusCode = 404;
      response.end(
        JSON.stringify({ method: request.method, url: request.url, body })
      );
    });
    server.listen(0, "127.0.0.1");
    await once(server, "listening");
    try {
      const docker = DockerClient({
        baseURL: `http://127.0.0.1:${server.address().port}`,
        socketPath: false,
        proxy: false,
      });
      assert.deepEqual(await docker.container.list(), {
        method: "GET",
        url: "/containers/json",
        body: "",
      });
      const body = { Image: "demo" };
      assert.deepEqual(await docker.container.create({ name: "app", body }), {
        method: "POST",
        url: "/containers/create?name=app",
        body: JSON.stringify(body),
      });
      assert.equal(
        (await docker.image.pull({ image: "demo" })).url,
        "/images/create?fromImage=demo"
      );
      await assert.rejects(
        docker.container.get({ id: "missing" }),
        (error) => error.response.status === 404
      );
    } finally {
      server.close();
    }
  });
});
