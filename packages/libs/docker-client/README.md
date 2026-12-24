# Node client library for Docker

A lean implementation of a node client targeting the Docker API.

```sh
npm i @grucloud/docker-client
```

- Uses [@grucloud/http-client](https://github.com/grucloud/grucloud/tree/main/packages/libs/http-client) to call the Docker API, through its UNIX socket or HTTP.
- Uses [Riocuru](https://www.npmjs.com/package/riocuru) to build the operations from request specifications.

## Setup

### Create a Docker client

```js
import { DockerClient } from "@grucloud/docker-client";

const docker = DockerClient({
  baseURL: "http://localhost/v1.41",
  socketPath: "/var/run/docker.sock",
  timeout: 15e3,
});
```

These options and the other ones of [@grucloud/http-client](https://github.com/grucloud/grucloud/tree/main/packages/libs/http-client) are optional. `dispatcher` is ignored: the client creates its own. The default timeout is 10 minutes, and does not apply to the logs.

To use HTTP instead of the socket:

```js
const docker = DockerClient({
  baseURL: "http://localhost:2375/v1.41",
  socketPath: false,
});
```

## Container API

Examples of the docker container API:

- list
- create
- start
- wait
- delete

### Create a container

Please refer to the official [ContainerCreate documentation](https://docs.docker.com/engine/api/v1.41/#operation/ContainerCreate) for a detailed list of the parameter.

```js
import { randomUUID } from "node:crypto";
import path from "node:path";

const containerImage = "grucloud-aws";
const localVolume = "volume";
const localVolumePath = path.resolve(localVolume);
const containerName = `${containerImage}-${randomUUID()}`;

const createParam = {
  name: containerName,
  body: {
    Image: containerImage,
    Cmd: ["help"],
    HostConfig: {
      Binds: [`${localVolumePath}:/app/output`],
    },
  },
};
const result = await docker.container.create(createParam);
assert(result.Id);
```

### Start a container

Start a container by name, options in [ContainerStart](https://docs.docker.com/engine/api/v1.41/#operation/ContainerStart)

```js
const startParam = {
  name: containerName,
};
await docker.container.start(startParam);
```

### Wait for a container

Wait for a container to finish.

```js
const waitParam = {
  name: containerName,
};
const result = await docker.container.wait(waitParam);
assert.equal(result.StatusCode, 0);
```

### List containers

List all containers, options defined in [ContainerList](https://docs.docker.com/engine/api/v1.41/#operation/ContainerList)

```js
const result = await docker.container.list({});
```

List a container by name:

```js
const result = await docker.container.list({
  filters: `{"name": ["${containerName}"]}`,
});
assert.equal(result.length, 1);
```

### Get container detail

Get a container details, options defined in [ContainerInspect](https://docs.docker.com/engine/api/v1.41/#operation/ContainerInspect)

```js
const result = await docker.container.get({ id: "container id" });
assert(result.State.Status);
```

### Retrieve container logs

Obtain the logs from the container by name. See all options at [ContainerLogs](https://docs.docker.com/engine/api/v1.41/#operation/ContainerLogs)

```js
const logParam = {
  name: containerName,
  options: {
    stdout: 1,
    stderr: 1,
    //tail: 100,
    //follow: 0,
  },
};
const stream = await docker.container.log(logParam);
stream.on("data", (data) => {
  console.log(data.toString());
});
stream.on("close", () => {});
stream.on("error", () => {});
```

### Destroy a container

Delete a container by name, options in [ContainerDelete](https://docs.docker.com/engine/api/v1.41/#operation/ContainerDelete)

```js
const destroyParam = {
  name: containerName,
};
await docker.container.delete(destroyParam);
```
