# @grucloud/http-client

A small HTTP client on top of `fetch`, used by the providers of GruCloud.

```js
import { createHttpClient } from "@grucloud/http-client";

const client = createHttpClient({
  baseURL: "https://api.example.com/v1",
  onHeaders: () => ({ Authorization: `Bearer ${token}` }),
});

const { status, headers, data } = await client.get("/items");
await client.post("/items", { name: "one" });
await client.request("/items/1", { method: "DELETE", timeout: 5e3 });
```

The methods are `get(url, config)`, `delete(url, config)`, `post(url, data, config)`, `put(url, data, config)`, `patch(url, data, config)` and `request(url, config)`. An object is sent as JSON, and a JSON answer is parsed.

| Option        | Default              |                                                                    |
| ------------- | -------------------- | ------------------------------------------------------------------ |
| `baseURL`     | `""`                 | Added before the URLs, except the absolute ones                    |
| `onHeaders`   | `() => ({})`         | Called for each request, not async                                 |
| `contentType` | `"application/json"` |                                                                    |
| `timeout`     | `30000`              | In milliseconds                                                    |
| `fetch`       | `globalThis.fetch`   | For the certificates and the sockets, see below, and for the tests |
| `logger`      | logs nothing         | `{ debug, info }`                                                  |
| `retry`       | tries once           | Gets `{ name, fn }` and calls `fn`. Only used by `get` and `post`  |

The `config` of a request can have `headers`, `baseURL`, `timeout`, and `responseType`: `"arraybuffer"` to get a `Buffer`, or `"stream"` to get a `Readable`. The timeout includes the time to read the answer.

## Certificates and unix sockets

`createNodeFetch` gives a function like `fetch`, with the options that `fetch` does not have:

```js
import { createHttpClient, createNodeFetch } from "@grucloud/http-client";

const kubernetes = createHttpClient({
  baseURL: "https://cluster.example.com",
  fetch: createNodeFetch({ ca, cert, key }),
});

const docker = createHttpClient({
  baseURL: "http://localhost/v1.41",
  fetch: createNodeFetch({ socketPath: "/var/run/docker.sock" }),
});
```

The options are the ones of the [`Agent` of Node](https://nodejs.org/api/https.html#class-httpsagent). There are differences with `fetch`: the body is a string or a buffer, the redirections are not followed, and the answers are not decompressed because it does not ask for it.

## Errors

- When the status is not 2xx, the error has `isHttpError: true` and `response: { status, statusText, headers, data }`.
- When there is no answer, the error has a `code`: `ECONNABORTED` for a timeout, `ECONNRESET` for a connection cut by the server, or the one of Node, such as `ECONNREFUSED`.

Both have the request in `config: { method, baseURL, url }`.

`@grucloud/core/HttpClient.js` is this client with the logger and the retries of GruCloud.
