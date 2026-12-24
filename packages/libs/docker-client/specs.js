import querystring from "node:querystring";

// The requests of the Docker API: { method, url: (params) => url }, and the other options of the http client.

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
    url: ({ name }) => `/containers/${name}`,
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

export const imagesSpec = {
  pull: {
    method: "POST",
    url: ({ image }) => `/images/create?fromImage=${image}`,
  },
};
