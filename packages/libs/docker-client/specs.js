import querystring from "node:querystring";

// The requests of the Docker API: { method, url: (params) => url }, and the other options of the http client.
// isProgress: Docker answers with its progress, one JSON per line. The status is 200 even when it fails.

// The logs can be followed as long as the container runs: this is the longest timeout, 24 days.
const NO_TIMEOUT = 2 ** 31 - 1;

export const containersSpec = {
  create: {
    method: "POST",
    url: ({ name }) => `/containers/create?name=${name}`,
  },
  start: {
    method: "POST",
    url: ({ name }) => `/containers/${name}/start`,
  },
  wait: {
    method: "POST",
    url: ({ name }) => `/containers/${name}/wait`,
  },
  delete: {
    method: "DELETE",
    url: ({ name, options }) =>
      `/containers/${name}?${querystring.stringify(options)}`,
  },
  get: {
    method: "GET",
    url: ({ id, options }) =>
      `/containers/${id}/json?${querystring.stringify(options)}`,
  },
  list: {
    method: "GET",
    url: (options) => `/containers/json?${querystring.stringify(options)}`,
  },
  log: {
    method: "GET",
    url: ({ name, options }) =>
      `/containers/${name}/logs?${querystring.stringify(options)}`,
    responseType: "stream",
    timeout: NO_TIMEOUT,
  },
};

// Runs a command in a container: create gives the Id for start.
// With Tty: true in both bodies, start answers with the raw output of the command.
export const execSpec = {
  create: {
    method: "POST",
    url: ({ name }) => `/containers/${name}/exec`,
  },
  start: {
    method: "POST",
    url: ({ id }) => `/exec/${id}/start`,
  },
};

export const imagesSpec = {
  pull: {
    method: "POST",
    url: ({ image }) => `/images/create?fromImage=${image}`,
    isProgress: true,
  },
  get: {
    method: "GET",
    url: ({ name }) => `/images/${name}/json`,
  },
  // The body is an archive with the Dockerfile: see createTar
  build: {
    method: "POST",
    url: ({ options }) => `/build?${querystring.stringify(options)}`,
    headers: { "content-type": "application/x-tar" },
    isProgress: true,
  },
};

export const systemSpec = {
  info: {
    method: "GET",
    url: () => "/info",
  },
};
