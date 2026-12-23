const Axios = require("axios");
const assert = require("assert");
const { joinUrl } = require("@grucloud/core/utils/joinUrl.js");
const { MockProvider } = require("@grucloud/provider-mock");

const mockUrl = joinUrl("http://localhost:8089");

const createAxios = ({ url }) => {
  assert(url);
  return Axios.create({
    baseURL: mockUrl(url),
    headers: { "Content-Type": "application/json" },
  });
};

const createResources = () => [
  {
    type: "Server",
    group: "Compute",
    name: "db-server",
    properties: () => ({
      diskSizeGb: "50",
      machineType: "e2-micro",
    }),
  },
];

exports.createResources = createResources;

exports.createStack = ({ createProvider }) => {
  return {
    provider: createProvider(MockProvider, {
      name: "mock",
      createResources,
      config: () => ({
        createAxios,
      }),
    }),
  };
};
