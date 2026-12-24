const assert = require("assert");
const { default: HttpClient } = require("@grucloud/core/HttpClient.js");
const { joinUrl } = require("@grucloud/core/utils/joinUrl.js");
const { MockProvider } = require("@grucloud/provider-mock");

const mockUrl = joinUrl("http://localhost:8089");

const createHttpClient = ({ url }) => {
  assert(url);
  return HttpClient({ baseURL: mockUrl(url) });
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
        createHttpClient,
      }),
    }),
  };
};
