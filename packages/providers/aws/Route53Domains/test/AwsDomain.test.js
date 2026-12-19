import assert from "node:assert";
import { AwsProvider } from "../../AwsProvider.js";

describe("AwsDomain", async function () {
  let config;
  let provider;
  let domain;

  const types = ["Domain"];
  const domainName = "grucloud.org";

  const createProvider = async ({ config }) => {
    const provider = await AwsProvider({
      config: () => ({}),
    });

    domain = provider.Route53Domains.useDomain({
      name: domainName,
    });

    await provider.start();

    return provider;
  };
  before(async function () {
    provider = await createProvider({ config });
  });
  after(async () => {});
});
